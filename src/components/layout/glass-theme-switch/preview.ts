export function createFooterPreview(button: HTMLButtonElement, initial: number) {
  const scene = button.closest<HTMLElement>('.footer-scene');
  const viewport = scene?.querySelector<HTMLElement>('.footer-art-viewport');
  let disposed = false;
  let ready = false;
  let value = initial;
  const update = (next: number) => {
    value = next;
    if (!ready || !viewport) return;
    viewport.style.setProperty('--footer-daylight', String(next));
  };
  if (scene && viewport) {
    const prefix = window.matchMedia('(max-width: 767px)').matches ? 'footer-mobile' : 'footer';
    Promise.all(
      ['day', 'night'].map((theme) => {
        const image = new Image();
        image.src = `/images/${prefix}-${theme}.avif`;
        return image.decode();
      })
    )
      .then(() => {
        if (disposed) return;
        ready = true;
        scene.dataset.themePreview = '';
        update(value);
      })
      .catch(() => {});
  }
  return {
    update,
    destroy() {
      disposed = true;
      if (!scene || !viewport) return;
      delete scene.dataset.themePreview;
      viewport.style.removeProperty('--footer-daylight');
    },
  };
}
