import { Fragment, useId } from 'react'
import type { Picture } from '../types/game.ts'
import { COLORS, VIEW_BOX } from '../constants/game.ts'
import { CutOutline, InkDetails } from './InkDetails.tsx'

interface Props {
  picture: Picture
  colored: boolean
}

/** Small still version of a picture for the start screen */
export function Thumbnail({ picture, colored }: Props) {
  const uid = useId()
  const cuts = new Set(picture.fields.map(f => f.clipTo).filter(Boolean))
  return (
    <svg className="thumbnail" viewBox={VIEW_BOX} aria-hidden="true">
      <defs>
        {picture.fields.filter(f => cuts.has(f.id)).map(f => (
          <clipPath key={f.id} id={`${uid}-${f.id}`}><path d={f.d} /></clipPath>
        ))}
      </defs>
      {picture.fields.map(f => (
        <Fragment key={f.id}>
          <path
            className="outline"
            d={f.d}
            fill={colored ? COLORS[f.color].hex : '#fff'}
            clipPath={f.clipTo && `url(#${uid}-${f.clipTo})`}
          />
          <CutOutline picture={picture} field={f} />
        </Fragment>
      ))}
      <InkDetails details={picture.details} />
    </svg>
  )
}
