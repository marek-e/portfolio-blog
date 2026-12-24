const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function initCatalog(root: HTMLElement) {
  const search = root.querySelector('input')!;
  const topics = root.querySelectorAll<HTMLButtonElement>('[data-topic]');
  const tags = root.querySelector<HTMLElement>('#tags')!;
  const tagButtons = Array.from(tags.querySelectorAll<HTMLButtonElement>('[data-tag]'));
  const toggle = root.querySelector<HTMLButtonElement>('.toggle')!;
  const tagLabel = toggle.querySelector('span')!;
  const summary = root.querySelector<HTMLElement>('.summary')!;
  const status = summary.querySelector<HTMLElement>('[role=status]')!;
  const empty = root.querySelector<HTMLElement>('.empty')!;
  const removeTopic = root.querySelector<HTMLButtonElement>('.remove-topic')!;
  const topicChip = removeTopic.querySelector('span')!;
  const removeTag = root.querySelector<HTMLButtonElement>('.remove-tag')!;
  const archive = root.querySelector<HTMLElement>('.archive');
  const posts = Array.from(root.querySelectorAll<HTMLElement>('[data-search]'));
  const pager = root.querySelector<HTMLElement>('.pagination')!;
  const [previous, next] = pager.querySelectorAll('button');
  const languageLinks = document.querySelectorAll<HTMLAnchorElement>(
    '.language-bookmark, [data-floating-navbar] a:not([data-nav-link], [data-nav-logo-link], [aria-current])'
  );
  const params = new URLSearchParams(location.search);
  let topic = params.get('category') ?? '';
  let tag = params.get('tag') ?? '';
  let page = Number(params.get('page')) || 1;
  search.value = params.get('q') ?? '';
  const pageSize = 2;

  function render() {
    const query = normalize(search.value.trim());
    const filtered = Boolean(topic || tag || query);
    const candidates = posts.filter(
      (post) =>
        (!topic || post.dataset.topics?.split(' ').includes(topic)) &&
        normalize(post.dataset.search!).includes(query)
    );
    const tagCounts = new Map<string, number>();
    for (const post of candidates) {
      for (const key of post.dataset.tags!.split(' ')) {
        tagCounts.set(key, (tagCounts.get(key) ?? 0) + 1);
      }
    }
    const matches = tag
      ? candidates.filter((post) => post.dataset.tags!.split(' ').includes(tag))
      : candidates;
    const paged = filtered ? matches : posts.slice(3);
    const pages = Math.max(1, Math.ceil(paged.length / pageSize));
    page = Math.min(pages, Math.max(1, Math.floor(page)));
    const offset = (page - 1) * pageSize;
    const visible = paged.slice(offset, offset + pageSize);
    posts.forEach((post) => (post.hidden = !visible.includes(post)));
    empty.hidden = matches.length > 0;
    if (archive) archive.hidden = filtered;
    summary.hidden = !filtered;
    const count = matches.length
      ? `${matches.length} ${matches.length === 1 ? status.dataset.one : status.dataset.many}`
      : status.dataset.empty!;
    const selected = tagButtons.find((button) => button.dataset.tag === tag);
    status.textContent =
      topic && pages > 1 ? `${offset + 1}–${offset + visible.length} / ${count}` : count;
    const topicLink = Array.from(topics).find((button) => button.dataset.topic === topic);
    const topicName = topicLink?.querySelector('strong')?.textContent ?? topic;
    removeTopic.hidden = !topic || !(tag || query);
    if (topicLink) topicChip.className = topicLink.dataset.chip!;
    topicChip.textContent = topicName + ' ×';
    const label = selected?.querySelector('span')?.textContent ?? tag;
    tagLabel.textContent = label || tagLabel.dataset.allTags!;
    removeTag.hidden = !tag;
    removeTag.textContent = label + ' ×';
    topics.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.topic === topic))
    );
    tagButtons.forEach((button) => {
      const key = button.dataset.tag!;
      const count = tagCounts.get(key) ?? 0;
      button.disabled = !count && key !== tag;
      button.setAttribute('aria-pressed', String(key === tag));
      button.setAttribute(
        'aria-label',
        `${button.querySelector('span')!.textContent}, ${count} ${count === 1 ? status.dataset.one : status.dataset.many}`
      );
      button.querySelector('small')!.textContent = String(count);
    });
    pager.hidden = pages <= 1;
    previous.disabled = page === 1;
    next.disabled = page === pages;
    pager.querySelector('span')!.textContent = `${page} / ${pages}`;
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({
      q: search.value.trim(),
      category: topic,
      tag,
      page: page > 1 ? String(page) : '',
    })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (filtered || page > 1) url.hash = 'browse';
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    for (const link of languageLinks) {
      link.search = url.search;
      link.hash = filtered || page > 1 ? 'browse' : '';
    }
  }

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const styles = getComputedStyle(root);
  function update(event: Event) {
    const animate = event instanceof MouseEvent && event.detail > 0 && motion.matches;
    const moving = animate
      ? posts
          .filter((post) => !post.hidden)
          .map((post) => ({ post, top: post.getBoundingClientRect().top }))
      : [];
    for (const post of posts) post.getAnimations().forEach((animation) => animation.cancel());
    page = 1;
    render();
    for (const { post, top } of moving) {
      if (post.hidden) continue;
      const delta = top - post.getBoundingClientRect().top;
      if (!delta || Math.abs(delta) > post.offsetHeight) continue;
      post.animate([{ transform: `translateY(${delta}px)` }, { transform: 'none' }], {
        duration: parseFloat(styles.getPropertyValue('--motion-standard')),
        easing: styles.getPropertyValue('--ease-out'),
      });
    }
  }

  for (const article of document.querySelectorAll<HTMLElement>('#fresh article, .older')) {
    article.onpointerover = (event) => {
      if (
        event.pointerType === 'mouse' &&
        event.target instanceof Element &&
        event.target.closest('h3 a')
      )
        article.dataset.reading = '';
    };
    article.onpointerleave = () => {
      delete article.dataset.reading;
    };
  }

  toggle.onclick = (event) => {
    tags.toggleAttribute('data-instant', event.detail === 0);
  };
  tags.ontoggle = () => {
    if (!tags.matches(':popover-open')) return;
    tags.toggleAttribute(
      'data-above',
      tags.getBoundingClientRect().top < toggle.getBoundingClientRect().top
    );
  };

  const shortcut = (event: KeyboardEvent) => {
    if (tags.matches(':popover-open')) tags.setAttribute('data-instant', '');
    if (
      event.key !== '/' ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.defaultPrevented ||
      (event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest('input,textarea,select')))
    )
      return;
    event.preventDefault();
    search.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: 'instant' });
  };
  document.addEventListener('keydown', shortcut);
  document.addEventListener(
    'astro:before-swap',
    () => document.removeEventListener('keydown', shortcut),
    { once: true }
  );
  removeTag.onclick = (event) => {
    tag = '';
    update(event);
    toggle.focus({ preventScroll: true });
  };
  removeTopic.onclick = (event) => {
    topic = '';
    update(event);
    search.focus({ preventScroll: true });
  };
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.journal a[data-category]')) {
    link.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      tag = search.value = '';
      topic = link.dataset.category!;
      update(event);
      root.scrollIntoView({ behavior: 'instant' });
      root
        .querySelector<HTMLButtonElement>('[data-topic][aria-pressed=true]')
        ?.focus({ preventScroll: true });
    };
  }
  root.addEventListener('focusin', (event) => {
    if (event.target !== toggle && !tags.contains(event.target as Node)) tags.hidePopover();
  });
  search.oninput = update;
  for (const button of topics) {
    button.onclick = (event) => {
      topic = topic === button.dataset.topic ? '' : button.dataset.topic!;
      update(event);
    };
  }
  for (const control of document.querySelectorAll<HTMLElement>(
    '#fresh [data-tag],#browse [data-tag]'
  )) {
    control.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (control.closest('#fresh')) {
        search.value = topic = '';
        tag = control.dataset.tag!;
      } else tag = tag === control.dataset.tag ? '' : control.dataset.tag!;
      tags.hidePopover();
      update(event);
      if (control instanceof HTMLAnchorElement) root.scrollIntoView({ behavior: 'instant' });
      toggle.focus({ preventScroll: true });
    };
  }
  root.querySelector<HTMLButtonElement>('.reset')!.onclick = (event) => {
    const activeTopic = root.querySelector<HTMLButtonElement>('[data-topic][aria-pressed=true]');
    topic = tag = search.value = '';
    update(event);
    (activeTopic ?? search).focus();
  };
  for (const button of [previous, next]) {
    button.onclick = () => {
      page += Number(button.dataset.step);
      render();
      const start = summary.hidden ? archive : summary;
      start?.scrollIntoView({ block: 'center', behavior: 'instant' });
      root
        .querySelector<HTMLAnchorElement>(
          summary.hidden ? '.older:not([hidden]) h3 a' : 'article:not([hidden]) h3 a'
        )
        ?.focus({ preventScroll: true });
    };
  }
  render();
}
