import type { BathStep, AnimalType } from '../types/game.ts'
import { DirtStains } from './DirtStains.tsx'

interface AnimalProps {
  animal: AnimalType
  completedStepsCount: number   // 0-5, drives dirt removal
  size?: number
  activeTool?: BathStep | null   // tool currently being applied
}

export function Animal({ animal, completedStepsCount, size = 90, activeTool }: AnimalProps) {
  const isDirty = completedStepsCount < 5

  return (
    <div
      className={`animal-figure ${isDirty ? 'animal-figure--dirty' : ''} ${activeTool ? 'animal-figure--active' : ''}`}
      data-testid={`animal-${animal}`}
      data-tool={activeTool ?? undefined}
      style={{ width: size, height: size }}
    >
      <DirtStains completedStepsCount={completedStepsCount} size={size} />
      {activeTool && <div className={`wash-effect wash-effect--${activeTool}`} aria-hidden="true" />}
      {animal === 'dog'     && <DogBody />}
      {animal === 'cat'     && <CatBody />}
      {animal === 'rabbit'  && <RabbitBody />}
      {animal === 'duck'    && <DuckBody />}
      {animal === 'hamster' && <HamsterBody />}
      {animal === 'pig'     && <PigBody />}
    </div>
  )
}

function DogBody() {
  return (
    <div className="animal--dog">
      <div className="dog-head">
        <div className="dog-ear dog-ear--left" />
        <div className="dog-ear dog-ear--right" />
        <div className="dog-eyes">
          <div className="dog-eye" />
          <div className="dog-eye" />
        </div>
        <div className="dog-nose" />
      </div>
      <div className="dog-body" />
      <div className="dog-legs">
        <div className="dog-leg" />
        <div className="dog-leg" />
      </div>
    </div>
  )
}

function CatBody() {
  return (
    <div className="animal--cat">
      <div className="cat-head">
        <div className="cat-ear cat-ear--left" />
        <div className="cat-ear cat-ear--right" />
        <div className="cat-eyes">
          <div className="cat-eye" />
          <div className="cat-eye" />
        </div>
        <div className="cat-nose" />
        <div className="cat-whiskers">
          <div className="cat-whisker-group">
            <div className="cat-whisker" />
            <div className="cat-whisker" />
          </div>
          <div className="cat-whisker-group">
            <div className="cat-whisker" />
            <div className="cat-whisker" />
          </div>
        </div>
      </div>
      <div className="cat-body" />
      <div className="cat-legs">
        <div className="cat-leg" />
        <div className="cat-leg" />
      </div>
    </div>
  )
}

function RabbitBody() {
  return (
    <div className="animal--rabbit">
      <div className="rabbit-head">
        <div className="rabbit-ear rabbit-ear--left" />
        <div className="rabbit-ear rabbit-ear--right" />
        <div className="rabbit-eyes">
          <div className="rabbit-eye" />
          <div className="rabbit-eye" />
        </div>
        <div className="rabbit-nose" />
      </div>
      <div className="rabbit-body" />
      <div className="rabbit-legs">
        <div className="rabbit-leg" />
        <div className="rabbit-leg" />
      </div>
    </div>
  )
}

function DuckBody() {
  return (
    <div className="animal--duck">
      <div className="duck-head">
        <div className="duck-eye" />
        <div className="duck-bill" />
      </div>
      <div className="duck-body" />
      <div className="duck-feet">
        <div className="duck-foot" />
        <div className="duck-foot" />
      </div>
    </div>
  )
}

function HamsterBody() {
  return (
    <div className="animal--hamster">
      <div className="hamster-head">
        <div className="hamster-ear hamster-ear--left" />
        <div className="hamster-ear hamster-ear--right" />
        <div className="hamster-eyes">
          <div className="hamster-eye" />
          <div className="hamster-eye" />
        </div>
        <div className="hamster-nose" />
      </div>
      <div className="hamster-body" />
      <div className="hamster-feet">
        <div className="hamster-foot" />
        <div className="hamster-foot" />
      </div>
    </div>
  )
}

function PigBody() {
  return (
    <div className="animal--pig">
      <div className="pig-head">
        <div className="pig-ear pig-ear--left" />
        <div className="pig-ear pig-ear--right" />
        <div className="pig-eyes">
          <div className="pig-eye" />
          <div className="pig-eye" />
        </div>
        <div className="pig-snout" />
      </div>
      <div className="pig-body" />
      <div className="pig-legs">
        <div className="pig-leg" />
        <div className="pig-leg" />
      </div>
    </div>
  )
}
