import { expansion } from './expansion';

const links: Record<string, string[]> = {
  'wat-inthakhin-sadue-mueang': ['wat-duang-di', 'wat-chedi-luang'],
  'wat-duang-di': ['wat-inthakhin-sadue-mueang', 'tha-phae-gate'],
  'tha-phae-gate': ['wat-muen-larn', 'wat-saen-fang', 'wat-buppharam', 'warorot-market'],
  'warorot-market': ['chansom-memorial-bridge', 'wat-ket-karam', 'wat-buppharam'],
  'wat-ket-karam': ['chansom-memorial-bridge', 'warorot-market', 'nawarat-bridge'],
  'chansom-memorial-bridge': ['warorot-market', 'wat-ket-karam', 'nawarat-bridge'],
  'nawarat-bridge': ['wat-upakhut', 'warorot-market', 'iron-bridge'],
  'iron-bridge': ['nawarat-bridge', 'chiang-mai-night-bazaar'],
  'wat-saen-fang': ['tha-phae-gate', 'wat-buppharam', 'warorot-market'],
};

export function relatedPlaces(slug: string) {
  const places = expansion.filter(item => item.kind === 'place' && item.slug !== slug);
  const preferred = links[slug] ?? [];
  return places.sort((a, b) => {
    const rank = (key: string) => preferred.includes(key) ? preferred.indexOf(key) : preferred.length;
    return rank(a.slug) - rank(b.slug);
  }).slice(0, 4);
}
