export function initCopyLink(id: string, url: () => string) {
  const copy = document.getElementById(id)!;
  const label = copy.querySelector('[aria-live]')!;
  const original = label.textContent;
  let timer: number;
  copy.onclick = async (event) => {
    try {
      await navigator.clipboard.writeText(url());
      label.textContent = copy.dataset.copied!;
      copy.toggleAttribute('data-instant', event.detail === 0);
      copy.dataset.done = '';
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        label.textContent = original;
        delete copy.dataset.done;
      }, 1800);
    } catch {
      window.prompt(copy.dataset.failed, url());
    }
  };

  document.addEventListener('astro:before-swap', () => clearTimeout(timer), { once: true });
}
