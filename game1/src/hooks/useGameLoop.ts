import { useEffect, useRef } from 'react'

export function useGameLoop(
  callback: (deltaTime: number, timestamp: number) => void,
  active: boolean,
): void {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    if (!active) return

    let lastTimestamp = 0
    let rafId: number

    const loop = (timestamp: number) => {
      // Cap delta at 100ms to avoid huge jumps after tab switch
      const deltaTime = lastTimestamp
        ? Math.min((timestamp - lastTimestamp) / 1000, 0.1)
        : 0
      lastTimestamp = timestamp
      callbackRef.current(deltaTime, timestamp)
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [active])
}
