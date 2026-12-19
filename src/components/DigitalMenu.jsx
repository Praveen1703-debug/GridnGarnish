import { AnimatePresence, motion } from 'motion/react'
import { categories, menu } from '../data/menu'
import Picture from './Picture'
import SplitText from './SplitText'

const ease = [0.7, 0, 0.2, 1]

export default function DigitalMenu({ category, setCategory }) {
  const items = menu.filter((m) => m.category === category)

  return (
    <section id="menu" className="section bg-snow text-ink">
      <div className="wrap">
        <SplitText lines={['The menu']} className="display text-[clamp(3.4rem,11vw,10rem)] italic" />
        <p className="mt-4 max-w-lg text-ink/70">
          Sample menu. Replace <code className="rounded bg-lilac px-1.5 py-0.5 text-sm">src/data/menu.js</code> with the verified items and prices.
        </p>

        <div className="sticky top-[4.5rem] z-30 -mx-[clamp(1.25rem,4vw,3.5rem)] mt-10 border-y border-ink/15 bg-snow/95 backdrop-blur-sm">
          <div role="tablist" aria-label="Menu categories" className="no-scrollbar wrap flex gap-1 overflow-x-auto py-3">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                id={`tab-${c}`}
                aria-selected={category === c}
                aria-controls="menu-panel"
                onClick={() => setCategory(c)}
                className={`relative shrink-0 px-5 py-3 text-sm font-bold transition-colors ${category === c ? 'text-lilac' : 'text-ink/70 hover:text-ink'}`}
              >
                {category === c && <motion.span layoutId="menu-pill" className="absolute inset-0 bg-ink" transition={{ duration: 0.5, ease }} />}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category}`} className="mt-10 min-h-[28rem]">
          <ul className="grid gap-x-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((m, i) => (
                <motion.li
                  layout
                  key={m.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.06 } }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
                  className="flex items-center gap-5 border-b border-ink/15 py-6"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden sm:h-28 sm:w-28">
                    <Picture item={m} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display text-[1.9rem] italic leading-none sm:text-4xl">{m.name}</h3>
                      {m.price && <span className="shrink-0 pt-1 font-bold">{m.price}</span>}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">{m.description}</p>
                    {(m.featured || m.bestseller) && (
                      <p className="mt-3 inline-block bg-grape px-2 py-1 text-[0.62rem] font-bold uppercase tracking-widest text-white">
                        {m.bestseller ? 'Bestseller' : 'Featured'}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </section>
  )
}
