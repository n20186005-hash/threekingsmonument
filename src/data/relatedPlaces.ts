import { expansion } from './expansion';

const links: Record<string, string[]> = {
  'wat-inthakhin-sadue-mueang': ['wat-duang-di', 'wat-chedi-luang'],
  'wat-duang-di': ['wat-inthakhin-sadue-mueang', 'tha-phae-gate'],
  'tha-phae-gate': ['wat-duang-di', 'wat-buppharam', 'warorot-market'],
  'warorot-market': ['wat-ket-karam', 'wat-buppharam'],
  'wat-ket-karam': ['warorot-market', 'tha-phae-gate'],
};

export function relatedPlaces(slug: string) {
  const places = expansion.filter(item => item.kind === 'place' && item.slug !== slug);
  const preferred = links[slug] ?? [];
  return places.sort((a, b) => {
    const rank = (key: string) => preferred.includes(key) ? preferred.indexOf(key) : preferred.length;
    return rank(a.slug) - rank(b.slug);
  }).slice(0, 4);
}
