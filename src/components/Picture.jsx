import DessertArt from './DessertArt'

// Renders a real photograph when `src` is set, otherwise the temporary illustration.
export default function Picture({ item, className = 'h-full w-full object-cover' }) {
  if (item.src) return <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className={className} />
  return <DessertArt {...item.art} label={item.alt} className={className} />
}
