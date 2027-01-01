'use client'

import { useState } from 'react'
import { getDictionary } from '@/i18n/dictionaries'
import type { Locale } from '@/i18n/config'
import { requestTiltAccess } from './tilt'

// Christmas scene standing on top of the nav bar: no sky or frame of its own, and the snow
// spills over the nav's edge. Every object reacts to a click, a tap or Enter/Space.

const SNOW = '#E2ECF8'
const SNOW_EDGE = '#B7C8DE'

const lights = [
  [222, 62], [236, 70], [214, 82], [230, 88], [246, 92], [204, 106], [220, 110], [238, 112], [255, 110],
]

// Clicking the tree cycles through these; the last one is "off"
const lightPalettes = [
  ['#FFD45E', '#FF6B6B', '#6EC8FF'],
  ['#FFD45E', '#FFE9A8', '#FFB84D'],
  ['#8FE3FF', '#FFFFFF', '#6EA8FF'],
  ['#0F4528', '#0F4528', '#0F4528'],
]

function Interactive({
  label,
  pressed,
  onActivate,
  children,
}: {
  label: string
  pressed?: boolean
  onActivate: () => void
  children: React.ReactNode
}) {
  const activate = () => {
    requestTiltAccess()
    onActivate()
  }
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      className="noel-object"
      // Don't take focus on a mouse click or tap, so the focus ring only shows for keyboard users
      onMouseDown={(e) => e.preventDefault()}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        activate()
      }}
    >
      <title>{label}</title>
      {children}
    </g>
  )
}

function Lamp({ x, label }: { x: number; label: string }) {
  const [isLit, setIsLit] = useState(true)
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="noel-light" opacity={isLit ? 1 : 0}>
        <circle cy="52" r="28" fill="url(#noel-glow)" />
        <path d="M-5 60 L-36 138 H36 L5 60Z" fill="url(#noel-beam)" />
      </g>
      <Interactive label={label} pressed={isLit} onActivate={() => setIsLit(!isLit)}>
        <rect x="-14" y="34" width="28" height="106" fill="transparent" />
        <path d="M-1.5 60h3v78h-3z M-5 131h10v8h-10z M-7 60h14v2.5h-14z" fill="#2B3348" />
        <path d="M-6 46h12l-2 14h-8z" fill={isLit ? '#FFE08A' : '#8C96AA'} stroke="#2B3348" strokeWidth="1.5" />
        <path d="M-9 46 0 37 9 46Z" fill={SNOW} stroke={SNOW_EDGE} strokeWidth="0.8" />
      </Interactive>
    </g>
  )
}

function Gift({
  x,
  color,
  ribbon,
  label,
  children,
}: {
  x: number
  color: string
  ribbon: string
  label: string
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <g transform={`translate(${x} 0)`}>
      <Interactive label={label} pressed={isOpen} onActivate={() => setIsOpen(!isOpen)}>
        <rect x="-2" y="110" width="28" height="30" fill="transparent" />
        {/* The surprise hides behind the box until the lid opens */}
        <g className={`noel-surprise ${isOpen ? 'is-open' : ''}`}>{children}</g>
        <path d="M1 122h22v17h-22z" fill={color} />
        <path d="M10 122h4v17h-4z" fill={ribbon} />
        <g className={`noel-lid ${isOpen ? 'is-open' : ''}`}>
          <path d="M-1 117h26v6h-26z" fill={color} />
          <path d="M10 117h4v6h-4z" fill={ribbon} />
          <path d="M12 117q-8-7-8-2t8 2q8-7 8-2t-8 2z" fill="none" stroke={ribbon} strokeWidth="1.8" />
        </g>
      </Interactive>
    </g>
  )
}

function Tree({ label }: { label: string }) {
  const [palette, setPalette] = useState(0)
  const colors = lightPalettes[palette]
  const isLit = palette < lightPalettes.length - 1
  return (
    <>
      <circle className="noel-light" cx="230" cy="88" r="58" fill="url(#noel-glow)" opacity={isLit ? 0.5 : 0} />
      <Interactive label={label} onActivate={() => setPalette((palette + 1) % lightPalettes.length)}>
        <path d="M225 120h10v19h-10z" fill="#6B4423" />
        <path d="M230 78 268 124H192Z" fill="#17603A" />
        <path d="M230 56 260 100H200Z" fill="#1E7548" />
        <path d="M230 36 250 76H210Z" fill="#278A57" />
        <path d="M230 36 239 54 Q234 51 230 55 Q226 51 221 54Z" fill={SNOW} />
        <path
          d="M213 74 Q230 84 247 72 M204 97 Q230 108 256 94 M196 119 Q230 128 264 118"
          fill="none"
          stroke="#F4D58A"
          strokeWidth="1.2"
        />
        {lights.map(([x, y], i) => (
          <circle
            key={`${x}-${y}`}
            className={isLit ? 'noel-twinkle' : undefined}
            style={{ animationDelay: `${(i % 4) * 0.5}s` }}
            cx={x}
            cy={y}
            r="2.4"
            fill={colors[i % colors.length]}
          />
        ))}
        <path
          d="M230 22l3 7 7.5.6-5.7 4.9 1.8 7.4-6.6-4-6.6 4 1.800-7.400-5.700-4.900 7.500-.6z"
          fill={isLit ? '#FFC93C' : '#C9B478'}
          stroke="#D99A1C"
          strokeWidth="0.6"
        />
      </Interactive>
    </>
  )
}

function Snowman({ label }: { label: string }) {
  const [isGreeting, setIsGreeting] = useState(false)
  return (
    <Interactive label={label} pressed={isGreeting} onActivate={() => setIsGreeting(!isGreeting)}>
      <rect x="292" y="74" width="40" height="66" fill="transparent" />
      <g className={isGreeting ? 'noel-hop' : undefined}>
        <path d="M298 118l-14-9" stroke="#6B4423" strokeWidth="2" strokeLinecap="round" />
        <path
          className={isGreeting ? 'noel-wave' : undefined}
          d={isGreeting ? 'M326 118l12-17' : 'M326 118l14-9'}
          stroke="#6B4423"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill="#F4F8FE" stroke={SNOW_EDGE}>
          <circle cx="312" cy="123" r="15" />
          <circle cx="312" cy="98" r="10.5" />
        </g>
        <g transform={isGreeting ? 'translate(0 -5) rotate(8 312 90)' : undefined}>
          <path d="M303 90h18v-3h-4V77h-10v10h-4z" fill="#1B2236" />
          <path d="M307 84h10v3h-10z" fill="#C0392B" />
        </g>
        <path d="M312 98l10 2-10 2z" fill="#F08A3C" />
        <path d="M302 105q10 6 20 0l1 4q-11 6-22 0z M317 108l5 11-5 1-3-11z" fill="#C0392B" />
        <g fill="#1B2236">
          <circle cx="308" cy="95" r="1.3" />
          <circle cx="315" cy="95" r="1.3" />
          <circle cx="312" cy="119" r="1.3" />
          <circle cx="312" cy="126" r="1.3" />
        </g>
      </g>
      {isGreeting && (
        <g>
          <path d="M328 62h46q4 0 4 4v11q0 4-4 4h-40l-8 6 2-7q-4 0-4-4v-10q0-4 4-4z" fill="#FFFFFF" stroke={SNOW_EDGE} />
          <text x="351" y="75" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1F2328">
            Ho ho ho!
          </text>
        </g>
      )}
    </Interactive>
  )
}

export function NoelScene({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).noel
  return (
    <svg
      viewBox="0 0 672 150"
      preserveAspectRatio="xMidYMax slice"
      role="group"
      aria-label={t.theme}
      className="noel-only pointer-events-none relative z-10 -mb-2 h-[120px] w-full select-none sm:h-[150px]"
    >
      <defs>
        <linearGradient id="noel-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC93C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFC93C" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="noel-glow">
          <stop offset="0" stopColor="#FFC93C" stopOpacity="0.65" />
          <stop offset="1" stopColor="#FFC93C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <Lamp x={410} label={t.lamp} />
      <Lamp x={510} label={t.lamp} />
      <Tree label={t.tree} />
      <Gift x={184} color="#C0392B" ribbon="#FFD45E" label={t.gift}>
        <path d="M12 104l2.600 5.800 6.200.5-4.700 4.100 1.500 6.100-5.600-3.300-5.600 3.300 1.500-6.100-4.700-4.100 6.200-.5z" fill="#FFC93C" stroke="#D99A1C" strokeWidth="0.6" />
      </Gift>
      <Gift x={252} color="#2F6FB3" ribbon="#F4F8FE" label={t.gift}>
        <path d="M12 120q-10-7-10-12 0-5 5-5 4 0 5 4 1-4 5-4 5 0 5 5 0 5-10 12z" fill="#E8476A" />
      </Gift>
      <Snowman label={t.snowman} />

      {/* Snow lying on the nav bar; its lower edge hangs over the green */}
      <path
        d="M0 137 Q60 131 120 136 T240 135 T360 136 T480 134 T600 136 T672 135 V143
           Q653 150 634 143 Q620 153 606 143 Q584 148 562 143 Q546 152 530 143 Q508 149 486 143 Q469 154 452 143 Q428 148 404 143 Q388 151 372 143 Q351 149 330 143
           Q313 154 296 143 Q273 149 250 143 Q232 152 214 143 Q195 148 176 143 Q157 153 138 143 Q115 149 92 143 Q74 152 56 143 Q28 149 0 143Z"
        fill={SNOW}
      />
    </svg>
  )
}
