import { initCopyLink } from './copy-link';
import { initCopyMarkdown } from './copy-markdown';

export function initReader() {
  const content = document.querySelector<HTMLElement>('.reading .prose');
  if (!content) return;
  const reading = content.closest<HTMLElement>('.reading')!;
  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener('keydown', () => reading.setAttribute('data-instant', ''), { signal });
  const resume = () => reading.removeAttribute('data-instant');
  window.addEventListener('pointerdown', resume, { signal });
  window.addEventListener('wheel', resume, { signal, passive: true });
  const chapters = reading.querySelector<HTMLButtonElement>('.chapter-toggle');
  if (chapters) {
    const panel = reading.querySelector<HTMLElement>('.chapter-panel')!;
    const compact = matchMedia('(max-width:1080px)');
    const sync = () => {
      panel.inert = compact.matches && chapters.getAttribute('aria-expanded') !== 'true';
    };
    compact.addEventListener('change', sync, { signal });
    sync();
    chapters.onclick = (event) => {
      chapters.toggleAttribute('data-instant', event.detail === 0);
      chapters.setAttribute(
        'aria-expanded',
        String(chapters.getAttribute('aria-expanded') !== 'true')
      );
      sync();
      update();
    };
    panel.onclick = (event) => {
      if (
        !compact.matches ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        !(event.target instanceof Element && event.target.closest('a'))
      )
        return;
      chapters.setAttribute('data-instant', '');
      chapters.setAttribute('aria-expanded', 'false');
      sync();
    };
  }
  for (const button of content.querySelectorAll<HTMLButtonElement>('[data-replay]')) {
    button.hidden = false;
    button.onclick = () => {
      for (const animation of button.closest('figure')!.getAnimations({ subtree: true })) {
        if (animation instanceof CSSAnimation) {
          animation.currentTime = 0;
          animation.play();
        }
      }
    };
  }
  initCopyLink('copy-link', () => location.href);
  initCopyMarkdown();
  const size = document.querySelector<HTMLButtonElement>('#text-size')!;
  size.onclick = () => {
    const line = window.innerHeight / 2;
    const anchor = Array.from(content.children).find((child) => {
      const rect = child.getBoundingClientRect();
      return rect.bottom >= line && rect.top < window.innerHeight;
    });
    const before = anchor?.getBoundingClientRect().top;
    size.setAttribute('aria-pressed', String(content.classList.toggle('large')));
    if (anchor && before !== undefined)
      window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
    update();
  };

  const ending = reading.querySelector<HTMLElement>('.sign-off')!;
  const meter = reading.querySelector<HTMLElement>('.reading-progress')!;
  const progress = meter.querySelector<HTMLElement>('.progress')!;
  const label = reading.querySelector('.contents-heading span')!;
  const percent = new Intl.NumberFormat(document.documentElement.lang, { style: 'percent' });
  const list = reading.querySelector<HTMLElement>('.chapters');
  const links = Array.from(reading.querySelectorAll<HTMLAnchorElement>('.chapters a'));
  const sections = links.map((link) =>
    document.getElementById(decodeURIComponent(link.hash.slice(1)))
  );
  let current = 0;
  let lastPercent = -1;
  function update(resized = false) {
    const bounds = content!.getBoundingClientRect();
    const fraction = Math.min(
      1,
      Math.max(0, (110 - bounds.top) / Math.max(1, bounds.height - window.innerHeight + 110))
    );
    if (
      !reading.classList.contains('finished') &&
      ending.getBoundingClientRect().bottom <= window.innerHeight
    )
      reading.classList.add('finished');
    progress.style.transform = `scaleX(${fraction})`;
    const value = Math.floor(fraction * 100);
    if (value !== lastPercent) {
      meter.setAttribute('aria-valuenow', String(value));
      label.textContent = percent.format(value / 100);
      lastPercent = value;
    }
    if (!list) return;
    const index =
      fraction === 1
        ? links.length - 1
        : Math.max(
            0,
            sections.findLastIndex(
              (section) => section && section.getBoundingClientRect().top <= 135
            )
          );
    if (index === current && !resized) return;
    const active = links[index];
    if (index !== current) {
      links[current]?.removeAttribute('aria-current');
      active.setAttribute('aria-current', 'location');
      current = index;
    }
    const top = active.offsetTop;
    if (!list.clientHeight) return;
    if (top < list.scrollTop || top + active.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = top - list.clientHeight / 3;
  }
  update();
  const resize = new ResizeObserver(() => update(true));
  resize.observe(content);
  if (list) resize.observe(list);
  window.addEventListener('resize', () => update(true), { signal });
  window.addEventListener('scroll', () => update(), { passive: true, signal });
  document.addEventListener(
    'astro:before-swap',
    () => {
      controller.abort();
      resize.disconnect();
    },
    { once: true }
  );
}
