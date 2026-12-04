const corridors = [
  { anchor: 'wat-chedi-luang', slugs: ['wat-inthakhin-sadue-mueang', 'wat-duang-di', 'wat-chang-taem', 'wat-chet-lin', 'wat-muen-toom', 'wat-phan-waen', 'wat-fon-soi'] },
  { anchor: 'tha-phae-gate', slugs: ['wat-muen-larn', 'wat-phan-on', 'wat-samphao', 'wat-umong-maha-therachan', 'wat-pan-ping', 'wat-saen-fang', 'wat-upakhut'] },
  { anchor: 'wat-phra-singh', slugs: ['wat-chai-phra-kiat', 'wat-tung-yu', 'wat-si-koet', 'wat-prasat', 'wat-muen-ngoen-kong', 'nong-buak-hard-park', 'wat-puak-hong', 'wat-puak-taem'] },
  { anchor: 'wat-chiang-man', slugs: ['wat-saen-mueang-ma-luang', 'wat-kuan-kha-ma', 'wat-chiang-yuen', 'wat-ku-tao'] },
  { anchor: 'warorot-market', slugs: ['wat-ket-karam', 'nawarat-bridge', 'chansom-memorial-bridge', 'iron-bridge'] },
  { anchor: 'wat-lok-moli', slugs: ['wat-chet-yot'] },
];

export function routeAnchor(slug: string) {
  return corridors.find(corridor => corridor.slugs.includes(slug))?.anchor;
}
