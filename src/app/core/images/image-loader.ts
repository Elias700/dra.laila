import { ImageLoaderConfig } from '@angular/common';

/**
 * Loader do NgOptimizedImage para as imagens geradas por scripts/process-images.mjs.
 * ngSrc="img/laila-hero" + largura 648 => /img/laila-hero-648.webp
 * Sem largura (atributo src de fallback), usa loaderParams.fallback (a maior largura gerada).
 */
export function siteImageLoader(config: ImageLoaderConfig): string {
  const width = config.width ?? (config.loaderParams?.['fallback'] as number | undefined);
  if (!width) throw new Error(`[image-loader] Informe loaderParams.fallback para ${config.src}`);
  return `/${config.src}-${width}.webp`;
}
