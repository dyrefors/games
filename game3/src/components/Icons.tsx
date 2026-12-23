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
    <button type="button" className="icon-btn" data-testid="home-btn" aria-label="All pictures" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.5 5 L7.5 12 L14.5 19" />
      </svg>
    </button>
  )
}
