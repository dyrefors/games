interface BathtubProps {
  waterState: 'normal' | 'rinsing' | 'soapy'
  showBubbles: boolean
}

const BUBBLE_POSITIONS = [
  { left: '15%', top: '30%', size: 10 },
  { left: '30%', top: '55%', size: 8 },
  { left: '50%', top: '25%', size: 14 },
  { left: '65%', top: '50%', size: 9 },
  { left: '80%', top: '35%', size: 12 },
  { left: '40%', top: '65%', size: 7 },
  { left: '72%', top: '70%', size: 10 },
]

export function Bathtub({ waterState, showBubbles }: BathtubProps) {
  const tubClass = [
    'bathtub',
    waterState === 'rinsing' ? 'bathtub--rinsing' : '',
    waterState === 'soapy' ? 'bathtub--soapy' : '',
  ].join(' ')

  return (
    <div className="bathtub-wrap" data-testid="bathtub">
      {/* Tap */}
      <div className="bathtub-tap" />

      {/* Tub */}
      <div className={tubClass}>
        {/* Bubbles */}
        <div className={`bubbles ${showBubbles ? 'bubbles--visible' : ''}`}>
          {BUBBLE_POSITIONS.map((b, i) => (
            <div
              key={i}
              className="bubble"
              style={{
                left: b.left,
                top: b.top,
                width: b.size,
                height: b.size,
                animationDelay: `${i * 0.22}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Legs */}
      <div className="bathtub-leg bathtub-leg--left" />
      <div className="bathtub-leg bathtub-leg--right" />
    </div>
  )
}
