export function initCopyButton(button: HTMLButtonElement | null) {
  if (!button || button.hasAttribute('data-copy-initialized')) return;

  const sheet = button.closest('.code-sheet')!;
  const pre = sheet.querySelector('pre')!;
  const status = sheet.querySelector('[role=status]')!;
  const french = button.matches(':lang(fr)');
  const label = french ? 'Copier le code' : 'Copy code';
  const copied = french ? 'Copié !' : 'Copied!';
  button.setAttribute('data-copy-initialized', '');
  button.ariaLabel = button.title = label;
  let resetTimer: number;

  button.onclick = async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.setAttribute('data-copied', '');
      status.textContent = button.ariaLabel = button.title = copied;
    } catch {
      button.removeAttribute('data-copied');
      button.ariaLabel = button.title = label;
      window.getSelection()?.selectAllChildren(pre);
      status.textContent = french ? 'Copiez le texte sélectionné' : 'Copy the selected text';
    }
    resetTimer = window.setTimeout(() => {
      button.removeAttribute('data-copied');
      button.ariaLabel = button.title = label;
      status.textContent = '';
    }, 2000);
  };
}

export function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-button]').forEach(initCopyButton);
}
