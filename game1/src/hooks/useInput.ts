import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { GAME_WIDTH } from '../constants/game'

export function useInput(containerRef: RefObject<HTMLDivElement | null>) {
  const keysRef = useRef<Set<string>>(new Set())
  const touchXRef = useRef<number | null>(null)

  // Keyboard
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        keysRef.current.add(e.key)
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  // Touch — maps screen x to logical game x
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const getLogicalX = (clientX: number) => {
      const rect = el.getBoundingClientRect()
      return ((clientX - rect.left) / rect.width) * GAME_WIDTH
    }

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault()
      touchXRef.current = getLogicalX(e.touches[0].clientX)
    }
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault()
      touchXRef.current = getLogicalX(e.touches[0].clientX)
    }
    const onTouchEnd = () => {
      touchXRef.current = null
    }

    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd)
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [containerRef])

  return { keysRef, touchXRef }
}
