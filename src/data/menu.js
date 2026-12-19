// SAMPLE MENU. Names, descriptions and categories are placeholders until the café supplies its real menu.
// `price` is intentionally null: prices only appear once verified. Set `src` to a real photo path to replace the illustration.
export const categories = ['Waffles', 'Pancakes', 'Desserts', 'Ice Cream', 'Milkshakes', 'Beverages', 'Snacks']

export const moods = [
  { id: 'chocolatey', label: 'Something chocolatey', blurb: 'Dark, rich and slightly dangerous.', category: 'Desserts' },
  { id: 'fruity', label: 'Something fruity', blurb: 'Bright, ripe and a little tart.', category: 'Ice Cream' },
  { id: 'creamy', label: 'Something creamy', blurb: 'Soft, slow and spoon-first.', category: 'Desserts' },
  { id: 'crispy', label: 'Something crispy', blurb: 'Golden edges and a proper crunch.', category: 'Waffles' },
  { id: 'refreshing', label: 'Something refreshing', blurb: 'Cold, clean and over ice.', category: 'Beverages' },
]

const item = (id, name, category, description, moods, art, extra = {}) => ({
  id, name, category, description, moods, art, price: null, src: null, featured: false, bestseller: false,
  alt: `${name} (illustrative placeholder)`, ...extra,
})

export const menu = [
  item('choc-waffle', 'Dark Chocolate Waffle', 'Waffles', 'Crisp grid, molten dark chocolate, a dusting of sugar.', ['chocolatey', 'crispy'], { variant: 'waffle', tone: 'caramel' }, { featured: true, bestseller: true }),
  item('berry-waffle', 'Strawberry Cream Waffle', 'Waffles', 'Fresh strawberries and whipped cream on a warm waffle.', ['fruity', 'creamy'], { variant: 'waffle', tone: 'berry' }),
  item('classic-stack', 'Classic Pancake Stack', 'Pancakes', 'Three fluffy pancakes, butter and syrup.', ['creamy'], { variant: 'pancakes', tone: 'cream' }, { featured: true }),
  item('hazelnut-pancakes', 'Hazelnut Chocolate Pancakes', 'Pancakes', 'Soft pancakes with a hazelnut-chocolate spread.', ['chocolatey'], { variant: 'pancakes', tone: 'choc' }),
  item('lava-cake', 'Molten Chocolate Cake', 'Desserts', 'A warm cake with a liquid chocolate centre.', ['chocolatey', 'creamy'], { variant: 'cake', tone: 'choc' }, { featured: true, bestseller: true }),
  item('berry-cheesecake', 'Berry Cheesecake Slice', 'Desserts', 'Creamy cheesecake with a tart berry top.', ['fruity', 'creamy'], { variant: 'cake', tone: 'berry' }),
  item('triple-sundae', 'Triple Scoop Sundae', 'Ice Cream', 'Three scoops, sauce, wafer and a cherry.', ['creamy', 'chocolatey'], { variant: 'sundae', tone: 'cocoa' }, { featured: true }),
  item('mango-cone', 'Mango Sorbet Cone', 'Ice Cream', 'Ripe mango sorbet in a crisp cone.', ['fruity', 'refreshing'], { variant: 'cone', tone: 'caramel' }),
  item('vanilla-cone', 'Vanilla Bean Cone', 'Ice Cream', 'Classic vanilla, slowly melting, in a waffle cone.', ['creamy'], { variant: 'cone', tone: 'cream' }),
  item('choc-shake', 'Dark Chocolate Shake', 'Milkshakes', 'Thick, cold and chocolate to the bottom.', ['chocolatey', 'creamy'], { variant: 'shake', tone: 'choc' }, { bestseller: true }),
  item('berry-shake', 'Strawberry Shake', 'Milkshakes', 'Strawberry blended with ice cream and milk.', ['fruity', 'creamy'], { variant: 'shake', tone: 'berry' }),
  item('lemon-cooler', 'Iced Lemon Cooler', 'Beverages', 'Lemon, mint and plenty of ice.', ['refreshing', 'fruity'], { variant: 'drink', tone: 'cream' }),
  item('cold-coffee', 'Cold Coffee', 'Beverages', 'Chilled coffee with milk and ice.', ['refreshing', 'creamy'], { variant: 'drink', tone: 'caramel' }),
  item('churros', 'Cinnamon Churros', 'Snacks', 'Crisp churros with a chocolate dip.', ['crispy', 'chocolatey'], { variant: 'churros', tone: 'cocoa' }, { featured: true }),
  item('waffle-bites', 'Waffle Bites', 'Snacks', 'Bite-size crispy waffles for sharing.', ['crispy'], { variant: 'waffle', tone: 'cocoa' }),
]
