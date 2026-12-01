import { DOCUMENT, DestroyRef, Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import type Lenis from 'lenis';

export interface AnimKit {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
}

export interface AnimateOptions {
  /** Roda também com prefers-reduced-motion (o callback deve usar kit + flag para versões estáticas). */
  runWhenReduced?: boolean;
}

/** Breakpoint do clone (992px). Desktop = tela larga + mouse. */
export const DESKTOP_QUERY = '(min-width: 992px) and (hover: hover) and (pointer: fine)';

/**
 * Central das animações de scroll (port do clone: GSAP + ScrollTrigger + SplitText + CustomEase + Lenis).
 * - Carrega o GSAP sob demanda, só no navegador (fora do bundle inicial e do caminho do LCP).
 * - Cada diretiva anima dentro de um gsap.context() revertido no destroy (sem vazamento).
 * - prefers-reduced-motion: nenhuma animação de scroll; tudo visível e estático.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly zone = inject(NgZone);
  private readonly doc = inject(DOCUMENT);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private kitPromise?: Promise<AnimKit>;
  private lenis: Lenis | null = null;

  get reducedMotion(): boolean {
    return this.isBrowser && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  get isDesktop(): boolean {
    return this.isBrowser && matchMedia(DESKTOP_QUERY).matches;
  }

  /**
   * Espera a página carregar e o navegador ficar ocioso antes de baixar/rodar o GSAP:
   * o hero é animado por CSS, então nada visível depende disto e o LCP/TBT ficam livres.
   */
  private whenIdle(): Promise<void> {
    return new Promise((resolve) => {
      const idle = () =>
        'requestIdleCallback' in window
          ? requestIdleCallback(() => resolve(), { timeout: 1200 })
          : setTimeout(resolve, 200);
      if (this.doc.readyState === 'complete') idle();
      else addEventListener('load', idle, { once: true });
    });
  }

  kit(): Promise<AnimKit> {
    this.kitPromise ??= this.whenIdle().then(() => Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('gsap/CustomEase'),
    ]).then(([g, st, sp, ce]) => {
      const { gsap } = g;
      gsap.registerPlugin(st.ScrollTrigger, sp.SplitText, ce.CustomEase);
      // Curvas do clone
      ce.CustomEase.create('out', '0.25,1,0.5,1');
      ce.CustomEase.create('inOut', '0.75,0,0.25,1');
      ce.CustomEase.create('in', '0.5,0,0.75,0');
      ce.CustomEase.create('dive', '0.6,0,0,1');
      ce.CustomEase.create('horScroll', '0.25,0,0.75,1');
      gsap.defaults({ ease: 'expo.out', duration: 0.8 });
      st.ScrollTrigger.config({ ignoreMobileResize: true });

      const kit: AnimKit = { gsap, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
      this.zone.runOutsideAngular(() => {
        void this.setupSmoothScroll(kit);
        addEventListener('scroll', () => (this.lastScroll = performance.now()), { passive: true });
        this.doc.fonts?.ready.then(() => this.refreshSoon());
        this.refreshSoon();
        // a altura da página muda (imagens, hidratação de seções) → recalcula gatilhos quando o scroll parar
        let last = this.doc.documentElement.scrollHeight;
        new ResizeObserver(() => {
          const h = this.doc.documentElement.scrollHeight;
          if (Math.abs(h - last) < 2) return;
          last = h;
          this.refreshSoon();
        }).observe(this.doc.body);
        // Impressão: conclui todas as entradas ainda não disparadas (nenhuma seção sai vazia).
        addEventListener('beforeprint', () => this.revealAll(kit));
      });
      return kit;
    }));
    return this.kitPromise;
  }

  /**
   * Executa `setup` dentro de um gsap.context com escopo no elemento, fora da zona do Angular,
   * e reverte tudo quando o componente/diretiva é destruído.
   */
  animate(
    scope: HTMLElement,
    destroyRef: DestroyRef,
    setup: (kit: AnimKit) => void | (() => void),
    options: AnimateOptions = {},
  ): void {
    if (!this.isBrowser) return;
    if (this.reducedMotion && !options.runWhenReduced) return;

    let destroyed = false;
    let ctx: gsap.Context | undefined;
    let teardown: void | (() => void);
    destroyRef.onDestroy(() => {
      destroyed = true;
      if (typeof teardown === 'function') teardown();
      ctx?.revert();
    });

    this.kit().then((kit) => {
      this.enqueue(() => {
        if (destroyed) return;
        this.zone.runOutsideAngular(() => {
          ctx = kit.gsap.context(() => {
            teardown = setup(kit);
          }, scope);
        });
      });
    });
  }

  // ---------- Fila com pausas: cada configuração roda em tarefas curtas (sem long tasks / TBT) ----------
  private readonly queue: (() => void)[] = [];
  private draining = false;
  private refreshTimer?: ReturnType<typeof setTimeout>;

  private enqueue(job: () => void): void {
    this.queue.push(job);
    if (!this.draining) {
      this.draining = true;
      setTimeout(() => this.drain(), 0);
    }
  }

  private drain(): void {
    const start = performance.now();
    while (this.queue.length && performance.now() - start < 8) this.queue.shift()!();
    if (this.queue.length) {
      setTimeout(() => this.drain(), 0);
      return;
    }
    this.draining = false;
    // um único refresh ao fim do lote (posições corretas depois de SplitText etc.)
    this.refreshSoon();
  }

  private lastScroll = 0;

  /**
   * ScrollTrigger.refresh() só com o scroll parado: durante uma rolagem suave (âncora do menu),
   * o refresh salva/restaura a posição e interromperia a rolagem.
   */
  private refreshSoon(): void {
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      if (performance.now() - this.lastScroll < 200) {
        this.refreshSoon();
        return;
      }
      this.kitPromise?.then((k) => k.ScrollTrigger.refresh());
    }, 150);
  }

  /** Rolagem até uma posição absoluta (px), pelo Lenis quando ativo. */
  scrollToY(top: number): void {
    if (!this.isBrowser) return;
    if (this.lenis && !this.reducedMotion) this.lenis.scrollTo(top, { duration: 0.9 });
    else scrollTo({ top, behavior: this.reducedMotion ? 'auto' : 'smooth' });
  }

  /** Rolagem até uma âncora compensando o header fixo; depois move o foco para a seção. */
  scrollToAnchor(id: string): void {
    if (!this.isBrowser) return;
    const target = this.doc.getElementById(id);
    if (!target) return;
    const offset = -(parseFloat(getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h')) || 72);
    const focus = () => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    history.replaceState(null, '', `#${id}`);
    // Seções com content-visibility só revelam a altura real quando renderizam: depois da rolagem,
    // mede de novo e corrige (até 3 vezes) para a seção ficar exatamente abaixo do header.
    const correct = (attempt: number) => {
      const delta = target.getBoundingClientRect().top + offset;
      if (Math.abs(delta) <= 4 || attempt >= 3) {
        focus();
        return;
      }
      if (this.lenis) this.lenis.scrollTo(this.lenis.scroll + delta, { duration: 0.5, onComplete: () => correct(attempt + 1) });
      else {
        scrollTo({ top: scrollY + delta, behavior: 'auto' });
        requestAnimationFrame(() => requestAnimationFrame(() => correct(attempt + 1)));
      }
    };
    if (this.lenis && !this.reducedMotion) {
      // posição numérica (o Lenis já somaria o scroll-padding-top se recebesse o elemento)
      const top = target.getBoundingClientRect().top + this.lenis.scroll + offset;
      this.lenis.scrollTo(top, { duration: 1.1, onComplete: () => correct(0) });
    } else {
      const top = target.getBoundingClientRect().top + scrollY + offset;
      const smooth = !this.reducedMotion;
      scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
      if (!smooth) {
        requestAnimationFrame(() => correct(0));
        return;
      }
      // espera a rolagem suave terminar (scrollend, com fallback por tempo)
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        removeEventListener('scrollend', finish);
        correct(0);
      };
      addEventListener('scrollend', finish, { once: true });
      setTimeout(finish, 1400);
    }
  }

  /** Leva ao estado final todas as animações de entrada (once) — usado na impressão e em capturas. */
  revealAll(kit: AnimKit): void {
    kit.ScrollTrigger.getAll().forEach((st) => {
      if (st.vars.once) st.animation?.progress(1);
    });
    this.doc.documentElement.classList.add('reveal-all');
  }

  /** Smooth scroll leve (Lenis) só no desktop com mouse e sem reduced-motion. */
  private async setupSmoothScroll(kit: AnimKit): Promise<void> {
    if (!this.isDesktop || this.reducedMotion) return;
    const { default: LenisCtor } = await import('lenis');
    const lenis = new LenisCtor({
      duration: 1.05,
      smoothWheel: true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    this.lenis = lenis;
    lenis.on('scroll', kit.ScrollTrigger.update);
    kit.gsap.ticker.add((time) => lenis.raf(time * 1000));
    kit.gsap.ticker.lagSmoothing(0);
    this.doc.documentElement.classList.add('has-smooth-scroll');
  }
}
