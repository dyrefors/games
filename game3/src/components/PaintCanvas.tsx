import { useEffect, useImperativeHandle, useRef } from 'react'
import type { Ref } from 'react'
import { PaintEngine } from '../utils/paintEngine.ts'

export type PaintCanvasHandle = Pick<PaintEngine, 'throwPaint' | 'celebrate'>

/** Transparent layer above the whole game where paint flies */
export function PaintCanvas({ ref }: { ref: Ref<PaintCanvasHandle> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<PaintEngine | null>(null)

  useEffect(() => {
    const engine = new PaintEngine(canvasRef.current!)
    engineRef.current = engine
    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [])

  useImperativeHandle(ref, () => ({
    throwPaint: t => engineRef.current?.throwPaint(t),
    celebrate: colors => engineRef.current?.celebrate(colors),
  }), [])

  return <canvas ref={canvasRef} className="paint-canvas" data-testid="paint-canvas" aria-hidden="true" />
}
