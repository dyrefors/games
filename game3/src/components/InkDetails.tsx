import type { Field, InkDetail, Picture } from '../types/game.ts'

export function InkDetails({ details }: { details: InkDetail[] }) {
  return (
    <g className="ink-details">
      {details.map((detail, i) => (
        <path
          key={i}
          className="outline"
          d={detail.d}
          fill={detail.fill === 'ink' ? '#111' : detail.fill === 'paper' ? '#fff' : 'none'}
          style={detail.width ? { strokeWidth: detail.width } : undefined}
        />
      ))}
    </g>
  )
}

/** A cut field covers the outline of the field it is cut to, so draw that again */
export function CutOutline({ picture, field }: { picture: Picture; field: Field }) {
  const parent = field.clipTo && picture.fields.find(f => f.id === field.clipTo)
  return parent ? <path className="outline cut-outline" d={parent.d} fill="none" /> : null
}
