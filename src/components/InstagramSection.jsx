import DessertArt from './DessertArt'
import MaskImage from './MaskImage'
import SplitText from './SplitText'
import ExternalAction from './ExternalAction'
import { business } from '../data/business'

const tiles = [
  { variant: 'cone', tone: 'caramel', ratio: '3 / 4', mt: 'mt-0' },
  { variant: 'shake', tone: 'berry', ratio: '1 / 1', mt: 'mt-16' },
  { variant: 'waffle', tone: 'cocoa', ratio: '4 / 5', mt: 'mt-6' },
  { variant: 'churros', tone: 'choc', ratio: '1 / 1', mt: 'mt-24' },
  { variant: 'cake', tone: 'cream', ratio: '3 / 4', mt: 'mt-10' },
]

export default function InstagramSection() {
  const { handle, url } = business.instagram
  return (
    <section id="social" className="section overflow-hidden bg-snow text-ink">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SplitText lines={['FOLLOW THE', 'CRAVINGS.']} className="display text-[clamp(3rem,9vw,8rem)]" />
          <div className="flex flex-col items-start gap-3">
            <p className="text-ink/70">{handle || 'Instagram handle to be added'}</p>
            <ExternalAction href={url} placeholder="Add verified Instagram link" className="btn" >Follow on Instagram</ExternalAction>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {tiles.map((t, i) => (
            <div key={i} className={`${t.mt} ${i > 3 ? 'hidden sm:hidden md:block' : i > 2 ? 'hidden sm:block' : ''}`}>
              <MaskImage ratio={t.ratio} delay={i * 0.08} parallax={6}>
                <DessertArt variant={t.variant} tone={t.tone} className="h-full w-full" />
              </MaskImage>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-ink/60">Illustrative tiles. This is a static arrangement, not a live Instagram feed.</p>
      </div>
    </section>
  )
}
