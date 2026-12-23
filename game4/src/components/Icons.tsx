interface StarIconProps {
  filled: boolean
}

export function StarIcon({ filled }: StarIconProps) {
  return (
    <svg className={`star ${filled ? 'is-filled' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2 L15 8.6 L22 9.5 L16.9 14.3 L18.2 21.2 L12 17.8 L5.8 21.2 L7.1 14.3 L2 9.5 L9 8.6Z" />
    </svg>
  )
}

interface SoundButtonProps {
  muted: boolean
  onToggle: () => void
}

export function SoundButton({ muted, onToggle }: SoundButtonProps) {
  return (
    <button
      type="button"
      className="icon-btn"
      data-testid="sound-btn"
      aria-label="Sound"
      aria-pressed={!muted}
      onClick={onToggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.5 L8 9.5 L13 5 L13 19 L8 14.5 L4 14.5Z" className="solid" />
        {muted ? <path d="M16.5 9.5 L21.5 14.5 M21.5 9.5 L16.5 14.5" /> : <path d="M16.5 9 C18.2 10.8 18.2 13.2 16.5 15 M19 6.5 C22.2 9.6 22.2 14.4 19 17.5" />}
      </svg>
    </button>
  )
}

export function HomeButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="icon-btn" data-testid="home-btn" aria-label="All levels" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.5 5 L7.5 12 L14.5 19" />
      </svg>
    </button>
  )
}

const TOOL_PATHS = {
  undo: 'M9 5 L4 10 L9 15 M4.5 10 H14 C22 10 22 19.5 14 19.5 H10',
  hint: 'M9.5 20.5 H14.5 M9 17 C9 14 6 13 6 9 C6 5.5 8.7 3 12 3 C15.3 3 18 5.5 18 9 C18 13 15 14 15 17 Z',
  tube: 'M4 4 V16 C4 21.5 12 21.5 12 16 V4 M2.5 4 H13.5 M18.5 9 V16 M15 12.5 H22',
  restart: 'M19.5 12 A7.5 7.5 0 1 1 16.5 6 M17 2 V6.5 H12.5',
}

export function ToolIcon({ name }: { name: keyof typeof TOOL_PATHS }) {
  return <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={TOOL_PATHS[name]} /></svg>
}
