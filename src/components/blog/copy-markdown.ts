const supportsPromisedClipboardItem = () =>
  typeof ClipboardItem !== 'undefined' && typeof navigator.clipboard?.write === 'function';

function writeText(text: string): Promise<void> {
  if (typeof navigator.clipboard?.writeText !== 'function') {
    return Promise.reject(new Error('Clipboard unavailable'));
  }

  return navigator.clipboard.writeText(text);
}

function writeWhilePending(pending: Promise<string>): Promise<void> {
  if (!supportsPromisedClipboardItem()) {
    return pending.then(writeText);
  }

  return navigator.clipboard
    .write([
      new ClipboardItem({
        'text/plain': pending.then((text) => new Blob([text], { type: 'text/plain' })),
      }),
    ])
    .catch(() => pending.then(writeText));
}

export function initCopyMarkdown() {
  const button = document.querySelector<HTMLButtonElement>('#copy-markdown');
  if (!button) return;
  const dialog = document.querySelector<HTMLDialogElement>('#markdown-dialog')!;
  const text = dialog.querySelector('textarea')!;
  const status = button.querySelector<HTMLElement>('[aria-live]')!;
  let pending: Promise<string> | null = null;
  let markdown: string | null = null;
  let timer: number;

  const prefetch = () => {
    pending ??= fetch(button.dataset.url!)
      .then((response) => {
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          throw new Error(`Could not fetch Markdown: ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        markdown = text;
        return text;
      })
      .catch((error: unknown) => {
        pending = null;
        throw error;
      });
    return pending;
  };

  const warm = () => void prefetch().catch(() => {});

  button.onfocus = warm;
  button.onpointerenter = warm;
  button.onclick = async () => {
    clearTimeout(timer);
    status.textContent = '';
    delete button.dataset.done;
    try {
      await (markdown === null ? writeWhilePending(prefetch()) : writeText(markdown));
      status.textContent = button.dataset.copied!;
      button.dataset.done = '';
    } catch {
      if (!button.isConnected) return;
      if (markdown !== null) {
        text.value = markdown;
        dialog.showModal();
        text.select();
        return;
      }
      status.textContent = button.dataset.failed!;
    }
    timer = window.setTimeout(() => {
      status.textContent = '';
      delete button.dataset.done;
    }, 1800);
  };
  document.addEventListener('astro:before-swap', () => clearTimeout(timer), { once: true });
}
