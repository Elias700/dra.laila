import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NAV } from '../../core/data/site-content';
import { ScrollAnimationService } from '../../core/animations';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';

/**
 * Header fixo. Transparente sobre o hero (claro: logo e links escuros); ganha fundo com blur ao rolar.
 * A cor (clara/escura) acompanha a seção sob o header (data-theme), como o initThemeChange do clone.
 */
@Component({
  selector: 'app-header',
  imports: [WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(document:keydown.escape)': 'closeMenu(true)' },
})
export class Header {
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);

  protected readonly nav = NAV;
  protected readonly scrolled = signal(false);
  // Começa 'light': o hero é claro (ajustes v2), então o HTML pré-renderizado já sai com header escuro sobre pérola.
  protected readonly theme = signal<'dark' | 'light'>('light');
  protected readonly menuOpen = signal(false);

  private readonly menuBtn = viewChild<ElementRef<HTMLButtonElement>>('menuBtn');
  private readonly menuPanel = viewChild<ElementRef<HTMLElement>>('menuPanel');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          this.scrolled.set(scrollY > 24);
          ticking = false;
        });
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Seção que está sob o header define o tema
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.theme.set((e.target as HTMLElement).dataset['theme'] === 'light' ? 'light' : 'dark');
          }
        },
        { rootMargin: '0px 0px -94% 0px' },
      );
      const observe = () => {
        io.disconnect();
        this.doc.querySelectorAll('[data-theme]').forEach((s) => io.observe(s));
      };
      observe();
      const sub = this.router.events.subscribe((e) => {
        if (e instanceof NavigationEnd) setTimeout(observe, 50);
      });

      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        io.disconnect();
        sub.unsubscribe();
        this.doc.documentElement.style.overflow = '';
      });
    });
  }

  protected go(event: Event, anchor: string): void {
    event.preventDefault();
    const wasOpen = this.menuOpen();
    this.closeMenu(false);
    // espera o menu fechar para não rolar com o scroll travado
    setTimeout(() => this.anim.scrollToAnchor(anchor), wasOpen ? 320 : 0);
  }

  protected toTop(event: Event): void {
    event.preventDefault();
    this.closeMenu(false);
    this.anim.scrollToAnchor('inicio');
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu(true);
      return;
    }
    this.menuOpen.set(true);
    this.doc.documentElement.style.overflow = 'hidden';
    setTimeout(() => this.menuPanel()?.nativeElement.querySelector<HTMLElement>('a')?.focus(), 60);
  }

  closeMenu(returnFocus: boolean): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.doc.documentElement.style.overflow = '';
    if (returnFocus) this.menuBtn()?.nativeElement.focus();
  }

  /** Trap de foco dentro do menu mobile. */
  protected trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.menuOpen()) return;
    const panel = this.menuPanel()?.nativeElement;
    const btn = this.menuBtn()?.nativeElement;
    if (!panel || !btn) return;
    const focusables = [btn, ...Array.from(panel.querySelectorAll<HTMLElement>('a[href], button'))];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
