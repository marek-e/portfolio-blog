import type { Lang } from '@/i18n';

export const categories = {
  ai: ['ai', 'agents'],
  web: ['web', 'vue', 'css', 'astro', 'web-dev'],
  tools: ['skills', 'dx', 'claude-code', 'slidev'],
  learning: ['learning', 'software-engineering'],
  security: ['security'],
};

export function tagKey(tag: string) {
  const key = tag.toLowerCase();
  if (key === 'ia') return 'ai';
  if (key === 'apprentissage') return 'learning';
  return key;
}

export function tagLabel(tag: string, lang: Lang) {
  const names: Record<string, string> = {
    ai: lang === 'fr' ? 'IA' : 'AI',
    learning: lang === 'fr' ? 'apprentissage' : 'learning',
    dx: 'DX',
    css: 'CSS',
    'claude-code': 'Claude Code',
    slidev: 'Slidev',
    vue: 'Vue',
  };
  const key = tagKey(tag);
  return Object.hasOwn(names, key) ? names[key] : tag.replaceAll('-', ' ');
}

export const tagVariants = {
  ai: 'pastel-pink-outline',
  web: 'pastel-blue-outline',
  tools: 'pastel-green-outline',
  learning: 'pastel-purple-outline',
  security: 'pastel-yellow-outline',
} as const;

const illustrations: Record<string, { cover: number; fr: string; en: string }> = {
  'prompt-caching-claude-code': { cover: 0, fr: 'pause café', en: 'coffee break' },
  'cognitive-debt': { cover: 1, fr: 'impliqué', en: 'Thinking' },
  clickjacking: { cover: 2, fr: 'un clic', en: 'a Click' },
  'slidev-ai-stunning-presentations-as-a-developer': { cover: 3, fr: 'bluffantes', en: 'stunning' },
  'agent-skills-the-missing-piece-of-your-ai-workflow': {
    cover: 4,
    fr: 'manquante',
    en: 'missing piece',
  },
};

export function illustrationFor(slug: string) {
  return Object.hasOwn(illustrations, slug) ? illustrations[slug] : { cover: 5, fr: '', en: '' };
}

export function postTopics(tags: string[]) {
  const keys = tags.map(tagKey);
  const groups = Object.keys(categories) as (keyof typeof categories)[];
  return groups.filter((key) => categories[key].some((tag) => keys.includes(tag)));
}

export function mainTopic(tags: string[]) {
  const topics = postTopics(tags);
  return topics.includes('learning')
    ? 'learning'
    : (topics.find((key) => categories[key].includes(tagKey(tags[0] ?? ''))) ?? topics[0]);
}
