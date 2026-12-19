import { useId } from 'react'

// Art-directed placeholder illustrations. They stand in for real photography and are
// swapped out automatically when an item's `src` is provided (see Picture.jsx).
const TONES = {
  cocoa: ['#1f1126', '#2d1a38'],
  choc: ['#2b1633', '#3b2147'],
  caramel: ['#B58AC4', '#a375b4'],
  berry: ['#80488F', '#703d7e'],
  cream: ['#F3EAF6', '#e6d6ec'],
}
const C = { cream: '#F4EBDD', soft: '#FFFDF8', gold: '#DBA462', goldLight: '#EBBE82', syrup: '#6e3517', choc: '#3a1f14', berry: '#D95F67', plate: '#FFFDF8', shadow: 'rgba(33,23,19,.22)' }

function Plate({ y = 372 }) {
  return (
    <g>
      <ellipse cx="200" cy={y + 8} rx="165" ry="30" fill={C.shadow} />
      <ellipse cx="200" cy={y} rx="160" ry="30" fill={C.plate} />
      <ellipse cx="200" cy={y - 3} rx="118" ry="18" fill="#efe6d6" />
    </g>
  )
}

function Strawberry({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -16c16 0 24 10 20 24C14 24 6 30 0 30S-14 24 -20 8c-4-14 4-24 20-24z" fill={C.berry} />
      <path d="M-9 -16l9-9 9 9z" fill="#4f7a3a" />
      <circle cx="-6" cy="2" r="1.6" fill="#f6c4c7" /><circle cx="6" cy="8" r="1.6" fill="#f6c4c7" /><circle cx="-2" cy="16" r="1.6" fill="#f6c4c7" />
    </g>
  )
}

const art = {
  waffle: (id) => (
    <g>
      <defs>
        <pattern id={`${id}w`} width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={C.gold} />
          <rect x="3" y="3" width="24" height="24" rx="3" fill={C.goldLight} stroke="#b98543" strokeWidth="1.5" />
        </pattern>
        <clipPath id={`${id}c`}><circle cx="200" cy="270" r="118" /></clipPath>
      </defs>
      <Plate />
      <circle cx="200" cy="278" r="118" fill="#9c6a33" />
      <circle cx="200" cy="268" r="118" fill={`url(#${id}w)`} />
      <g clipPath={`url(#${id}c)`}>
        <path d="M70 250c30-20 50 10 80-6s50 14 80-4 60 10 90-2v60H70z" fill={C.choc} opacity=".92" />
        <path d="M110 190c20 40 30 20 50 60M230 180c-10 40 10 50 30 70" stroke={C.choc} strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
      <circle cx="200" cy="232" r="38" fill={C.cream} /><circle cx="176" cy="240" r="26" fill={C.soft} /><circle cx="226" cy="242" r="24" fill={C.soft} />
      <Strawberry x="140" y="300" s={1.1} /><Strawberry x="262" y="304" s={1.2} /><Strawberry x="200" y="206" s={0.9} />
    </g>
  ),
  pancakes: () => (
    <g>
      <Plate />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="82" y={276 - i * 46} width="236" height="48" rx="24" fill={i === 2 ? '#F0C88C' : '#D9A15F'} />
          <rect x="94" y={282 - i * 46} width="212" height="8" rx="4" fill="rgba(255,255,255,.28)" />
        </g>
      ))}
      <path d="M96 170c20-24 56-26 104-22s84-4 104 22c8 20-16 26-24 18-8 30-30 30-34 4-6 28-34 30-40 0-8 24-34 26-40 0-8 20-30 22-34 0-10 12-42 4-36-22z" fill={C.syrup} />
      <rect x="170" y="128" width="60" height="34" rx="5" fill="#F7E7A1" /><rect x="170" y="128" width="60" height="9" rx="4" fill="#fff6c9" />
      <Strawberry x="124" y="168" s={0.8} /><Strawberry x="282" y="170" s={0.8} />
    </g>
  ),
  sundae: () => (
    <g>
      <ellipse cx="200" cy="448" rx="92" ry="12" fill={C.shadow} />
      <rect x="192" y="380" width="16" height="60" fill="#d8dde0" /><ellipse cx="200" cy="442" rx="70" ry="10" fill="#cfd5d9" />
      <path d="M92 292h216c0 56-40 96-108 96S92 348 92 292z" fill="rgba(255,253,248,.78)" stroke="#e4e9ec" strokeWidth="3" />
      <circle cx="146" cy="282" r="44" fill="#5a3a2b" /><circle cx="254" cy="282" r="44" fill="#E88A90" /><circle cx="200" cy="244" r="50" fill={C.cream} />
      <path d="M162 232c10 24 26 8 38 30s30 0 40-26" stroke={C.syrup} strokeWidth="10" fill="none" strokeLinecap="round" />
      <rect x="226" y="150" width="26" height="110" rx="4" fill="#E2B678" transform="rotate(18 239 205)" />
      <circle cx="198" cy="190" r="15" fill="#b3202f" /><path d="M198 176c4-14 12-20 20-22" stroke="#4f7a3a" strokeWidth="3" fill="none" />
    </g>
  ),
  shake: () => (
    <g>
      <ellipse cx="200" cy="452" rx="80" ry="11" fill={C.shadow} />
      <path d="M120 190h160l-18 250h-124z" fill="rgba(255,253,248,.35)" stroke="#fff" strokeWidth="3" />
      <path d="M126 238h148l-14 200h-120z" fill="#5a3321" />
      <path d="M126 238h148l-3 34h-142z" fill="#6c4430" />
      <circle cx="140" cy="190" r="34" fill={C.soft} /><circle cx="200" cy="170" r="44" fill={C.cream} /><circle cx="262" cy="192" r="32" fill={C.soft} />
      <path d="M150 188c10 22 20 6 30 24" stroke={C.choc} strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="214" y="70" width="14" height="150" rx="7" fill={C.berry} transform="rotate(14 221 145)" />
      <circle cx="200" cy="140" r="14" fill="#b3202f" />
    </g>
  ),
  cake: () => (
    <g>
      <Plate />
      <path d="M96 340L156 190h168L284 340z" fill="#4a2a1d" />
      <path d="M96 340L156 190h168L284 340z" fill="none" stroke="#2b160d" strokeWidth="2" />
      <path d="M110 300h170M122 262h156M134 226h140" stroke="#7a4a33" strokeWidth="8" opacity=".7" />
      <path d="M156 190h168l-8 26c-12 14-18 0-30 14s-18-4-30 12-22-6-34 10-22-8-34 10z" fill={C.choc} />
      <ellipse cx="240" cy="188" rx="84" ry="14" fill="#2b160d" />
      <Strawberry x="226" y="172" s={0.95} />
      <rect x="150" y="312" width="150" height="20" rx="10" fill="#F4EBDD" opacity=".9" />
    </g>
  ),
  drink: () => (
    <g>
      <ellipse cx="200" cy="456" rx="80" ry="11" fill={C.shadow} />
      <path d="M118 150h164l-16 300H134z" fill="rgba(255,253,248,.3)" stroke="#fff" strokeWidth="3" />
      <path d="M126 210h148l-12 236H138z" fill="#E8C25A" opacity=".92" />
      {[[150, 230], [212, 250], [170, 300], [228, 322], [146, 372]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="48" height="48" rx="9" fill="rgba(255,255,255,.55)" transform={`rotate(${i * 11 - 14} ${x + 24} ${y + 24})`} />
      ))}
      <circle cx="268" cy="150" r="42" fill="#F6E27A" /><circle cx="268" cy="150" r="32" fill="#FBEFA2" stroke="#fff6c9" strokeWidth="3" />
      <path d="M268 118v64M236 150h64M245 127l46 46M291 127l-46 46" stroke="#F6E27A" strokeWidth="3" />
      <rect x="196" y="60" width="12" height="200" rx="6" fill="#4f9a6a" transform="rotate(10 202 160)" />
      <path d="M132 214c20 8 20-8 40 0s20-8 40 0 20-8 40 0 18-6 22 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".7" />
    </g>
  ),
  churros: () => (
    <g>
      <Plate y={380} />
      {[[100, 330, -18], [130, 300, -6], [160, 330, 8]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 100} ${y})`}>
          <rect x={x} y={y - 120 + i * 8} width="190" height="38" rx="19" fill="#D4903F" />
          {Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M${x + 16 + k * 20} ${y - 116 + i * 8}v30`} stroke="#a76521" strokeWidth="3" strokeLinecap="round" />)}
          <rect x={x + 12} y={y - 114 + i * 8} width="166" height="6" rx="3" fill="rgba(255,255,255,.28)" />
        </g>
      ))}
      <ellipse cx="290" cy="318" rx="54" ry="20" fill="#f4ebdd" /><ellipse cx="290" cy="312" rx="44" ry="13" fill={C.choc} />
    </g>
  ),
  cone: () => (
    <g>
      <ellipse cx="200" cy="470" rx="60" ry="9" fill={C.shadow} />
      <path d="M142 280h116L200 452z" fill="#D9A15F" />
      <path d="M156 300l86 40M170 336l60 28M242 300l-86 40M230 336l-60 28" stroke="#a76f32" strokeWidth="4" />
      <circle cx="200" cy="246" r="62" fill="#F4A93C" /><circle cx="200" cy="170" r="56" fill={C.cream} />
      <path d="M144 276c4 28 14 20 18 4M240 282c2 22 12 18 16 2" stroke="#F4A93C" strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="176" cy="152" r="9" fill="rgba(255,255,255,.5)" />
    </g>
  ),
}

export default function DessertArt({ variant = 'waffle', tone = 'caramel', className = '', label, ...rest }) {
  const id = useId().replace(/:/g, '')
  const [bg, bg2] = TONES[tone] || TONES.caramel
  const Draw = art[variant] || art.waffle
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <rect width="400" height="500" fill={bg} />
      <circle cx="200" cy="260" r="190" fill={bg2} />
      <Draw id={id} />
    </svg>
  )
}
