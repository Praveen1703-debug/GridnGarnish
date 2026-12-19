// TEMPORARY ILLUSTRATIONS. Replace each `src` with an authentic café photograph (and keep `alt` descriptive).
// ratio is CSS aspect-ratio so the masonry keeps its mixed portrait / landscape rhythm.
const g = (id, title, category, art, ratio) => ({ id, title, category, art, ratio, src: null, alt: `${title} (illustrative placeholder)` })

export const galleryCategories = ['All', 'Sweet', 'Frozen', 'Sips']

export const gallery = [
  g('g1', 'Waffle, warm', 'Sweet', { variant: 'waffle', tone: 'caramel' }, '4 / 5'),
  g('g2', 'Sundae, slow', 'Frozen', { variant: 'sundae', tone: 'cocoa' }, '1 / 1'),
  g('g3', 'The stack', 'Sweet', { variant: 'pancakes', tone: 'cream' }, '4 / 3'),
  g('g4', 'Shake, dark', 'Sips', { variant: 'shake', tone: 'choc' }, '3 / 4'),
  g('g5', 'Molten centre', 'Sweet', { variant: 'cake', tone: 'berry' }, '4 / 5'),
  g('g6', 'Cone, mango', 'Frozen', { variant: 'cone', tone: 'caramel' }, '3 / 4'),
  g('g7', 'Over ice', 'Sips', { variant: 'drink', tone: 'cream' }, '1 / 1'),
  g('g8', 'Churros, dipped', 'Sweet', { variant: 'churros', tone: 'cocoa' }, '4 / 3'),
]

export const offers = [
  { id: 'o1', title: 'The weekend pairing', text: 'Sample offer: replace with a verified deal from the café.', art: { variant: 'waffle', tone: 'berry' } },
  { id: 'o2', title: 'Shake and a bite', text: 'Sample offer: replace with a verified deal from the café.', art: { variant: 'shake', tone: 'caramel' } },
  { id: 'o3', title: 'Scoops for two', text: 'Sample offer: replace with a verified deal from the café.', art: { variant: 'sundae', tone: 'cream' } },
]
