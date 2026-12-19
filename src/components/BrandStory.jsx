import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import SplitText from './SplitText'
import MaskImage from './MaskImage'
import DessertArt from './DessertArt'
import Reveal from './Reveal'
import { business } from '../data/business'

export default function BrandStory() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yA = useTransform(scrollYProgress, [0, 1], ['6%', '-10%'])
  const yB = useTransform(scrollYProgress, [0, 1], ['-4%', '14%'])

  return (
    <section id="story" ref={ref} className="section relative overflow-hidden bg-lilac text-ink">
      <div className="wrap">
        <SplitText
          lines={['NOT JUST A DESSERT.', 'A LITTLE MOMENT', 'OF HAPPINESS.']}
          className="display max-w-6xl text-[clamp(2.6rem,9vw,8.5rem)]"
          stagger={0.08}
        />

        <div className="mt-16 grid grid-cols-12 gap-y-12 md:mt-28">
          <div className="col-span-12 md:col-span-4 md:sticky md:top-32 md:self-start">
            <p className="label text-grape">Our story</p>
            <div className="mt-5 space-y-5 text-lg leading-relaxed">
              {business.story.map((p, i) => (
                <Reveal key={i} delay={i * 0.1} as="p">{p}</Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-8">
              <a href="#menu" className="btn" style={{ '--btn-fill': '#1E1024', '--btn-hover': '#F3EAF6' }}>See what we serve</a>
            </Reveal>
          </div>

          <div className="relative col-span-12 grid grid-cols-12 gap-4 md:col-span-7 md:col-start-6">
            <motion.div className="col-span-8" style={{ y: reduced ? 0 : yA }}>
              <MaskImage ratio="3 / 4" parallax={6}>
                <DessertArt variant="pancakes" tone="berry" label="Illustrative stack of pancakes (placeholder)" className="h-full w-full" />
              </MaskImage>
            </motion.div>
            <motion.div className="col-span-4 mt-24" style={{ y: reduced ? 0 : yB }}>
              <MaskImage ratio="3 / 5" delay={0.15} from="left" parallax={5}>
                <DessertArt variant="drink" tone="cocoa" label="Illustrative iced drink (placeholder)" className="h-full w-full" />
              </MaskImage>
            </motion.div>
            <div className="col-span-7 col-start-3 -mt-6 md:-mt-14">
              <MaskImage ratio="16 / 10" delay={0.1} parallax={5}>
                <DessertArt variant="sundae" tone="caramel" label="Illustrative sundae (placeholder)" className="h-full w-full" />
              </MaskImage>
              <p className="mt-3 text-xs text-ink/60">Illustrations stand in for café photography.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
