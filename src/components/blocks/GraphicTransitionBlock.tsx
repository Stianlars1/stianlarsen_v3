import type { BlockOf } from './types'

export function GraphicTransitionBlock({ block }: { block: BlockOf<'graphicTransition'> }) {
  return (
    <div
      aria-hidden="true"
      className="graphic-transition"
      data-intensity={block.graphic.intensity}
      data-motion={block.graphic.motion}
      data-tone={block.graphic.tone}
      data-variant={block.graphic.variant}
    >
      <svg fill="none" focusable="false" viewBox="0 0 900 176">
        <path
          className="graphic-transition-surface"
          d="M0 28H236L254 46H646L664 28H900V148H662L644 130H256L238 148H0V28Z"
        />
        <path className="graphic-transition-guide" d="M0 46H236L254 64H646L664 46H900" />
        <path className="graphic-transition-guide" d="M0 130H238L256 112H644L662 130H900" />
        <path className="graphic-transition-signal" d="M196 88H704" pathLength="1" />
        <circle className="graphic-transition-node" cx="196" cy="88" r="4" />
        <circle className="graphic-transition-node" cx="704" cy="88" r="4" />
      </svg>
    </div>
  )
}
