import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { business } from '../data/business'
import SplitText from './SplitText'

const ease = [0.7, 0, 0.2, 1]

function Tile({ href, platform, base, fill, text })  {
  const live = Boolean(href)
  const Tag = live ? motion.a : motion.div
  const props = live
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { 'aria-disabled': true, title: 'Link to be added' }
  return (
    <Tag {...props} initial="rest" whileHover={live ? 'hover' : 'rest'} whileFocus={live ? 'hover' : 'rest'} className={`group relative flex min-h-[16rem] flex-col justify-between overflow-hidden p-8 transition-colors duration-500 md:min-h-[22rem] md:p-12 ${text} ${base} ${live ? '' : 'opacity-70'}`}>
      <motion.span aria-hidden="true" className={`absolute inset-0 ${fill}`} variants={{ rest: { y: '101%' }, hover: { y: '0%' } }} transition={{ duration: 0.6, ease }} />
      <span className="relative flex items-center justify-between">
        <span className="label">{live ? 'Opens in a new tab' : 'Link to be added'}</span>
        <motion.span variants={{ rest: { x: 0, y: 0 }, hover: { x: 8, y: -8 } }} transition={{ duration: 0.5, ease }}><ArrowUpRight size={44} strokeWidth={1.5} aria-hidden="true" /></motion.span>
      </span>
      <span className="relative display text-[clamp(2.6rem,6vw,5.5rem)] italic">Order on<br />{platform}</span>
      {live && <span className="sr-only">(opens in a new tab)</span>}
    </Tag>
  )
}

export default function OrderSection() {
  return (
    <section id="order" className="section bg-aubergine text-lilac">
      <div className="wrap">
        <SplitText lines={['Craving it now?']} className="display text-[clamp(2.8rem,8vw,7rem)]" />
        <p className="mt-4 max-w-md text-lilac/75">We deliver through our partners. You&rsquo;ll order on their app, not here.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Tile href={business.swiggy} platform="Swiggy" base="bg-grape" fill="bg-lilac" text="text-white hover:text-ink focus-visible:text-ink" />
          <Tile href={business.zomato} platform="Zomato" base="bg-orchid" fill="bg-snow" text="text-ink" />
        </div>
      </div>
    </section>
  )
}
