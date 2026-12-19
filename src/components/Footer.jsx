import { motion, useReducedMotion } from 'motion/react'
import { business, navLinks } from '../data/business'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Footer() {
  const { ref, inView } = useScrollReveal({ margin: '0px 0px -5% 0px' })
  const reduced = useReducedMotion()
  const text = 'Grid & Garnish'
  const { instagram, swiggy, zomato, phone } = business
  const link = (href, label) => href ? <a className="link-u" href={href} target="_blank" rel="noopener noreferrer">{label}</a> : <span className="text-lilac/40">{label} (to be added)</span>

  return (
    <footer className="overflow-hidden bg-ink pt-20 text-lilac">
      <div className="wrap grid gap-12 pb-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="display text-3xl italic">{business.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="label text-orchid">Explore</p>
          {navLinks.map((l) => <a key={l.href} className="link-u w-fit" href={l.href}>{l.label}</a>)}
        </nav>
        <div className="flex flex-col gap-3">
          <p className="label text-orchid">Order</p>
          {link(swiggy, 'Swiggy')}
          {link(zomato, 'Zomato')}
        </div>
        <div className="flex flex-col gap-3">
          <p className="label text-orchid">Reach us</p>
          {phone ? <a className="link-u w-fit" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a> : <span className="text-lilac/40">Phone (to be added)</span>}
          {link(instagram.url, instagram.handle || 'Instagram')}
        </div>
      </div>

      <div ref={ref} aria-hidden="true" className="display flex select-none justify-center whitespace-nowrap px-2 text-[clamp(3rem,13.2vw,14rem)] italic leading-[0.95] text-lilac/90">
        {text.split('').map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em]">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: '105%' }}
              animate={inView ? { y: '0%' } : undefined}
              transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.05 }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          </span>
        ))}
      </div>

      <div className="wrap flex flex-col justify-between gap-2 border-t border-lilac/15 py-6 text-sm text-lilac/60 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Grid &amp; Garnish. All rights reserved.</p>
        <p>Site by ProbablyCached</p>
      </div>
    </footer>
  )
}
