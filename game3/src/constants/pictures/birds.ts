import type { Picture } from '../../types/game.ts'
import {
  SHEET, box, circ, disc, draw, ell, eyes, f, field, floor, flower, ground, ink, mirror, oval, pair, paper,
  petal, picture, rot, sky, smallFish, smile, solid, sun,
} from './shapes.ts'

const WING = 'M168 235 C100 310 105 430 180 480 C225 410 215 300 168 235Z'
const TUFT = 'M172 215 L158 78 L275 145Z'
const owl = picture('owl', 'Owl', [
  field('night', 'sky', 'blue', SHEET, [75, 85]),
  field('moon', 'moon', 'yellow', circ(505, 100, 66), [505, 100]),
  field('branch', 'branch', 'brown', 'M0 480 C200 455 400 510 600 470 L600 530 C400 565 200 510 0 540Z', [470, 518]),
  field('leaf-left', 'left leaf', 'green', 'M40 485 C35 410 100 390 140 400 C145 460 105 495 40 485Z', [92, 444]),
  field('leaf-right', 'right leaf', 'green', 'M478 492 C478 415 540 395 582 405 C585 465 545 502 478 492Z', [532, 450]),
  field('tuft-left', 'left ear', 'purple', TUFT, [192, 134]),
  field('tuft-right', 'right ear', 'purple', mirror(TUFT), [408, 134]),
  field('body', 'body', 'purple', ell(300, 315, 145, 188), [300, 158]),
  field('tummy', 'tummy', 'orange', ell(300, 402, 88, 90), [300, 440]),
  field('wing-left', 'left wing', 'sky', WING, [160, 375]),
  field('wing-right', 'right wing', 'sky', mirror(WING), [440, 375]),
  field('eye-left', 'left eye', 'yellow', circ(238, 238, 58), [220, 222]),
  field('eye-right', 'right eye', 'yellow', circ(362, 238, 58), [380, 222]),
  field('beak', 'beak', 'orange', 'M272 268 L328 268 L300 330Z', [300, 288]),
], [
  { d: circ(264, 254, 15), fill: 'ink' },
  { d: circ(336, 254, 15), fill: 'ink' },
  { d: 'M254 380 C264 392 274 392 284 380 M316 380 C326 392 336 392 346 380 M285 352 C295 364 305 364 315 352', width: 5 },
  { d: 'M240 490 L240 515 M256 494 L256 520 M344 494 L344 522 M360 490 L360 520', width: 9 },
  { d: 'M60 220 L60 240 M50 230 L70 230 M550 260 L550 280 M540 270 L560 270 M110 290 L110 310 M100 300 L120 300', width: 5 },
])

const HALF = 'M294 165 C140 165 85 300 118 410 C150 510 235 545 294 548Z'
const ladybug = picture('ladybug', 'Ladybug', [
  field('sky', 'sky', 'sky', SHEET, [300, 38]),
  field('leaf', 'leaf', 'green', 'M10 370 C60 190 220 130 340 130 C480 130 560 220 592 380 C540 540 400 592 290 590 C150 588 50 520 10 370Z', [60, 380]),
  field('head', 'head', 'gray', circ(300, 155, 80), [300, 106]),
  field('wing-left', 'left wing', 'red', HALF, [262, 230]),
  field('wing-right', 'right wing', 'red', mirror(HALF), [338, 230]),
  field('spot-1', 'first spot', 'brown', circ(190, 285, 35), [190, 285]),
  field('spot-2', 'second spot', 'brown', circ(410, 285, 35), [410, 285]),
  field('spot-3', 'third spot', 'brown', circ(178, 405, 35), [178, 405]),
  field('spot-4', 'fourth spot', 'brown', circ(422, 405, 35), [422, 405]),
  field('spot-5', 'fifth spot', 'brown', circ(248, 470, 30), [248, 470]),
  field('spot-6', 'sixth spot', 'brown', circ(352, 470, 30), [352, 470]),
  field('flower-left', 'left flower', 'pink', flower(88, 90, 76), [88, 46]),
  field('flower-left-middle', 'middle of the left flower', 'yellow', circ(88, 94, 26), [88, 94]),
  field('flower-right', 'right flower', 'pink', flower(512, 90, 76), [512, 46]),
  field('flower-right-middle', 'middle of the right flower', 'yellow', circ(512, 94, 26), [512, 94]),
], [
  { d: 'M300 165 L300 548' },
  { d: circ(268, 138, 10), fill: 'ink' },
  { d: circ(332, 138, 10), fill: 'ink' },
  { d: 'M264 82 C255 50 240 40 222 40 M336 82 C345 50 360 40 378 40' },
  { d: 'M112 330 L70 312 M118 440 L78 462 M170 508 L142 542 M488 330 L530 312 M482 440 L522 462 M430 508 L458 542', width: 10 },
])

const WING_TOP = 'M290 270 C250 130 125 55 62 110 C15 155 45 290 125 312 C190 330 262 312 290 290Z'
const WING_LOW = 'M288 300 C215 305 118 325 112 402 C108 480 195 520 240 470 C272 432 286 370 292 320Z'
const butterfly: Picture = {
  id: 'butterfly',
  name: 'Butterfly',
  palette: ['sky', 'green', 'yellow', 'purple', 'pink', 'orange'],
  fields: [
    { id: 'sky', label: 'sky', color: 'sky', d: SHEET, badge: [300, 55] },
    { id: 'sun', label: 'sun', color: 'yellow', d: circ(570, 30, 92), badge: [552, 48] },
    { id: 'hill', label: 'hill', color: 'green', d: 'M0 470 C140 410 240 470 330 480 C430 490 500 430 600 450 L600 600 L0 600Z', badge: [300, 540] },
    { id: 'low-left', label: 'lower left wing', color: 'pink', d: WING_LOW, badge: [240, 345] },
    { id: 'low-right', label: 'lower right wing', color: 'pink', d: mirror(WING_LOW), badge: [360, 345] },
    { id: 'top-left', label: 'upper left wing', color: 'purple', d: WING_TOP, badge: [218, 245] },
    { id: 'top-right', label: 'upper right wing', color: 'purple', d: mirror(WING_TOP), badge: [382, 245] },
    { id: 'spot-top-left', label: 'upper left spot', color: 'yellow', d: circ(125, 180, 48), badge: [125, 180] },
    { id: 'spot-top-right', label: 'upper right spot', color: 'yellow', d: circ(475, 180, 48), badge: [475, 180] },
    { id: 'spot-low-left', label: 'lower left spot', color: 'orange', d: circ(182, 425, 38), badge: [182, 425] },
    { id: 'spot-low-right', label: 'lower right spot', color: 'orange', d: circ(418, 425, 38), badge: [418, 425] },
    { id: 'body', label: 'body', color: 'green', d: ell(300, 335, 28, 118), badge: [300, 330] },
    { id: 'head', label: 'head', color: 'orange', d: circ(300, 196, 42), badge: [300, 176] },
  ],
  details: [
    { d: 'M284 158 C275 125 255 112 236 116 M316 158 C325 125 345 112 364 116' },
    { d: circ(236, 116, 6), fill: 'ink' },
    { d: circ(364, 116, 6), fill: 'ink' },
    { d: circ(284, 203, 5), fill: 'ink' },
    { d: circ(316, 203, 5), fill: 'ink' },
    { d: 'M286 217 C294 226 306 226 314 217', width: 4 },
    { d: 'M276 278 C292 286 308 286 324 278 M273 372 C290 380 310 380 327 372 M280 415 C292 421 308 421 320 415', width: 4 },
  ],
}

const duck = draw('duck', 'Duck', [
  sky(), sun(80, 80), floor('water', 'blue', 380),
  f('body', 'yellow', 'M75 300 C150 370 240 370 290 330 L430 320 C500 345 520 460 440 510 L190 510 C100 480 50 400 75 300Z'),
  f('head', 'yellow', disc(385, 215, 105)),
  f('beak', 'orange', 'M478 195 C525 180 570 200 582 225 C560 258 505 265 470 250Z'),
  f('wing', 'orange', 'M160 385 C220 345 330 365 350 420 C305 480 200 480 160 385Z'),
  f('bow', 'red', 'M345 325 L290 295 L285 362 L345 340 L402 365 L402 300Z'),
  f('waves', 'blue', 'M0 500 C50 470 110 470 150 498 C200 470 260 470 300 498 C350 470 410 470 450 498 C490 470 550 470 600 500 L600 600 L0 600Z'),
  f('lily pad', 'green', oval(120, 552, 80, 26)), f('water lily', 'pink', flower(120, 528, 36)),
  smallFish('fish', 'orange', 470, 552, 0.8),
], [solid(disc(420, 195, 13)), ink('M478 226 L545 228', 5), ink('M215 410 C245 425 275 425 300 410', 5)])

const bee = draw('bee', 'Bee', [
  sky(), ground('grass', 'green', 490),
  f('back wing', 'gray', rot(oval(290, 145, 62, 110), -22, 290, 200)), f('front wing', 'gray', rot(oval(385, 145, 62, 110), 14, 385, 200)),
  f('body', 'yellow', oval(345, 325, 180, 125)),
  f('first stripe', 'brown', box(300, 180, 54, 300), 'body'), f('second stripe', 'brown', box(405, 180, 54, 300), 'body'),
  f('head', 'orange', disc(170, 310, 92)),
  f('stem', 'green', box(78, 505, 30, 110)), f('flower', 'purple', flower(93, 490, 62)), f('middle of the flower', 'yellow', disc(93, 492, 26)),
  f('other flower', 'purple', flower(500, 535, 52)),
], [solid('M522 310 L570 325 L522 342Z'), eyes(34, 295, 12, 160), smile(160, 330, 30), ink('M135 225 C125 180 100 170 80 175 M195 222 C200 180 180 160 165 155'), solid(disc(80, 175, 9)), solid(disc(165, 155, 9))])

const snail = draw('snail', 'Snail', [
  sky(), sun(525, 75), ground('grass', 'green', 510),
  f('snail', 'peach', 'M45 540 C45 490 120 480 142 445 C150 400 110 345 95 300 C80 235 190 220 205 285 C225 380 250 440 330 450 C440 455 540 480 580 540Z'),
  f('shell', 'orange', disc(360, 320, 168)), f('middle ring', 'yellow', disc(368, 335, 115)), f('inner ring', 'red', disc(376, 348, 60)),
  f('leaf', 'green', 'M20 130 C40 70 110 55 170 80 C150 140 80 165 20 130Z'),
  f('mushroom stem', 'yellow', box(60, 515, 40, 60, 8)), f('mushroom', 'red', 'M18 528 C18 445 142 445 142 528Z'),
], [ink('M125 245 L105 190 M170 240 L180 185'), solid(disc(103, 183, 12)), solid(disc(182, 178, 12)), smile(148, 300, 24), ink('M30 128 L150 88', 4)])

const caterpillar = draw('caterpillar', 'Caterpillar', [
  sky(), sun(525, 75), f('leaf', 'green', 'M10 470 C90 380 420 370 595 450 C520 600 130 620 10 470Z'),
  f('fifth part', 'yellow', disc(500, 355, 58)), f('fourth part', 'orange', disc(425, 375, 64)), f('third part', 'yellow', disc(340, 362, 68)), f('second part', 'orange', disc(250, 380, 70)),
  f('head', 'red', disc(150, 295, 100)),
  f('hat', 'purple', 'M78 205 C80 90 220 90 222 205Z'), f('hat edge', 'purple', box(50, 190, 200, 38, 18)),
  f('apple', 'red', 'M390 130 C365 95 310 105 312 158 C315 205 355 225 390 212 C425 225 465 205 468 158 C470 105 415 95 390 130Z'),
], [eyes(34, 285, 13, 145), smile(145, 318, 36), ink('M390 130 C388 105 395 90 408 80'), ink('M240 448 L232 475 M268 446 L272 474 M330 428 L325 458 M356 428 L362 458 M415 436 L410 464 M440 436 L446 464 M492 412 L488 440 M514 410 L522 436', 8), ink('M60 480 C200 500 400 500 540 465', 5)])

const parrot = draw('parrot', 'Parrot', [
  sky(), pair('leaves', 'green', 'M-10 -10 L170 -10 C165 40 130 50 125 85 C85 85 75 125 40 125 C25 150 5 150 -10 150Z'),
  f('left tail feather', 'blue', petal(300, 420, 112, 0, 185, 48)), f('right tail feather', 'yellow', petal(300, 420, 68, 0, 185, 48)), f('middle tail feather', 'green', petal(300, 420, 90, 0, 190, 50)),
  pair('crest', 'orange', petal(300, 140, -118, 0, 125, 42)), f('middle crest', 'yellow', petal(300, 140, -90, 0, 128, 44)),
  f('body', 'red', 'M300 85 C405 85 430 210 422 320 C412 420 360 465 300 470 C240 465 188 420 178 320 C170 210 195 85 300 85Z'),
  f('tummy', 'yellow', oval(300, 370, 68, 80)),
  pair('wing', 'blue', 'M190 215 C130 270 125 390 185 440 C235 390 240 290 190 215Z'),
  f('beak', 'orange', 'M262 195 C280 172 320 172 338 195 C342 240 318 275 300 285 C282 275 258 240 262 195Z'),
  f('branch', 'brown', box(-10, 452, 620, 44)),
], [paper(disc(240, 165, 27)), paper(disc(360, 165, 27)), eyes(58, 167, 12), ink('M300 178 L300 200', 5), ink('M255 440 L255 470 M275 440 L275 474 M325 440 L325 474 M345 440 L345 470', 9)])

const chick = draw('chick', 'Chick', [
  sky(), sun(80, 80), ground('grass', 'green', 450),
  pair('wing', 'orange', 'M190 270 C120 255 85 300 90 345 C130 365 180 350 205 325Z'),
  f('chick', 'yellow', disc(300, 275, 145)),
  f('beak', 'orange', 'M262 268 L338 268 L300 318Z'),
  f('eggshell', 'pink', 'M125 385 L183 340 L242 395 L300 345 L358 395 L417 340 L475 385 C478 510 395 575 300 575 C205 575 122 510 125 385Z'),
  f('first dot', 'purple', disc(205, 445, 30)), f('second dot', 'purple', disc(310, 490, 32)), f('third dot', 'purple', disc(400, 435, 30)),
  f('eggshell hat', 'pink', 'M195 165 C205 40 395 40 405 165 L370 190 L335 155 L300 190 L265 155 L230 190Z'),
  f('left flower', 'red', flower(70, 520, 44)), f('right flower', 'red', flower(530, 520, 44)),
], [eyes(55, 235, 13)])

const FAN = [-180, -150, -120, -90, -60, -30, 0]
const peacock = draw('peacock', 'Peacock', [
  sky('yellow'), ground('grass', 'green', 440),
  ...FAN.map((a, i) => f(`feather ${i + 1}`, i % 2 ? 'purple' : 'green', petal(300, 345, a, 0, 285, 92))),
  ...FAN.map((a, i) => {
    const t = (a * Math.PI) / 180
    return f(`dot ${i + 1}`, i % 2 ? 'sky' : 'orange', disc(Math.round(300 + 210 * Math.cos(t)), Math.round(345 + 210 * Math.sin(t)), 29))
  }),
  f('body', 'blue', 'M300 190 C345 190 358 255 342 320 C410 380 420 550 300 558 C180 550 190 380 258 320 C242 255 255 190 300 190Z'),
  f('tummy', 'sky', oval(300, 450, 52, 72)),
  f('beak', 'orange', 'M282 265 L318 265 L300 305Z'),
], [eyes(20, 240, 8), ink('M300 190 L300 155 M288 192 L272 160 M312 192 L328 160', 6), solid(disc(300, 150, 8)), solid(disc(268, 154, 8)), solid(disc(332, 154, 8)), ink('M270 556 L265 585 M330 556 L335 585', 9)])

export const BIRDS: Picture[] = [
  owl, ladybug, butterfly, duck, bee, snail, caterpillar, parrot, chick, peacock,
]
