// Single source of truth for verified business details.
// Leave a value as null until the owner confirms it: the UI shows a clearly labelled
// placeholder instead of a fake link or invented fact.
export const business = {
  name: 'Grid & Garnish',
  tagline: 'Where every little craving becomes something extraordinary.',
  address: null, // e.g. '12 Example Street, City 600001'
  phone: null, // e.g. '+91 98765 43210'
  whatsapp: null, // digits only with country code, e.g. '919876543210'
  hours: null, // e.g. [{ days: 'Mon–Fri', time: '12:00 – 23:00' }, { days: 'Sat–Sun', time: '11:00 – 00:00' }]
  mapsUrl: null, // optional direct Google Maps link; otherwise built from address
  instagram: { handle: null, url: null }, // e.g. { handle: '@gridandgarnish', url: 'https://instagram.com/...' }
  swiggy: null, // verified Swiggy restaurant URL
  zomato: null, // verified Zomato restaurant URL
  // Draft copy for the brand story. Replace with text supplied by the café.
  story: [
    'Grid & Garnish is a dessert café built around small, well-made indulgences: waffles, pancakes, ice cream, shakes and the sweet things in between.',
    'Draft copy: replace this paragraph with the café\u2019s own story, in the café\u2019s own words.',
  ],
}

export const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const directionsUrl = (b = business) =>
  b.mapsUrl || (b.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}` : null)

export const whatsappUrl = (b = business) => (b.whatsapp ? `https://wa.me/${b.whatsapp}` : null)
