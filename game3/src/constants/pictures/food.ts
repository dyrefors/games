import type { Picture } from '../../types/game.ts'
import {
  SHEET, box, circ, cloud, disc, draw, drip, ell, eyes, f, field, floor, flower, ground, ink, oval, pair,
  paper, petal, picture, poly, rot, shift, smile, solid, sparks, star, wall,
} from './shapes.ts'

const icecream: Picture = {
  id: 'icecream',
  name: 'Ice cream',
  palette: ['sky', 'pink', 'yellow', 'orange', 'brown', 'red'],
  fields: [
    { id: 'wall', label: 'background', color: 'sky', d: SHEET, badge: [80, 200] },
    { id: 'table', label: 'table', color: 'red', d: 'M0 500 L600 500 L600 600 L0 600Z', badge: [110, 550] },
    { id: 'wafer', label: 'wafer stick', color: 'orange', d: 'M385 175 L470 30 L522 60 L437 215Z', badge: [470, 90] },
    { id: 'scoop-top', label: 'top scoop', color: 'yellow', d: circ(300, 185, 98), badge: [300, 240] },
    { id: 'sauce', label: 'chocolate sauce', color: 'brown', d: 'M198 170 C200 60 400 60 402 170 C402 215 368 212 362 180 C352 160 335 170 334 195 C332 232 298 232 294 195 C290 160 268 165 262 200 C255 235 198 225 198 170Z', badge: [300, 135] },
    { id: 'cherry', label: 'cherry', color: 'red', d: circ(300, 75, 34), badge: [300, 76] },
    { id: 'cone', label: 'cone', color: 'orange', d: 'M190 370 L300 580 L410 370Z', badge: [300, 450] },
    { id: 'scoop-left', label: 'left scoop', color: 'pink', d: 'M118 320 C118 205 300 205 300 320 C300 345 280 352 262 342 C245 362 222 362 208 344 C190 362 165 360 154 342 C135 352 118 342 118 320Z', badge: [208, 292] },
    { id: 'scoop-right', label: 'right scoop', color: 'brown', d: 'M300 320 C300 205 482 205 482 320 C482 342 465 352 446 342 C435 360 410 362 392 344 C378 362 355 362 338 342 C320 352 300 345 300 320Z', badge: [392, 292] },
    { id: 'rim', label: 'cone rim', color: 'yellow', d: 'M168 345 C250 372 350 372 432 345 L420 400 C345 420 255 420 180 400Z', badge: [300, 388] },
  ],
  details: [
    { d: 'M302 42 C305 22 325 12 350 14' },
    { d: 'M222 428 L330 520 M280 414 L356 474 M378 428 L270 520 M320 414 L244 474', width: 4 },
    { d: 'M406 188 L488 46 M428 122 L468 146 M447 88 L488 112', width: 4 },
    { d: 'M165 275 L178 262 M250 262 L262 274 M170 310 L186 316 M238 312 L252 304 M205 252 L214 244', width: 7 },
  ],
}

const CANDLES = [225, 300, 375]
const FLAME = (x: number) => `M${x} 62 C${x + 34} 95 ${x + 30} 125 ${x} 125 C${x - 30} 125 ${x - 34} 95 ${x} 62Z`
const cake = picture('cake', 'Birthday cake', [
  field('wall', 'wall', 'sky', SHEET, [75, 85]),
  field('table', 'table', 'purple', box(-10, 480, 620, 130), [70, 560]),
  field('plate', 'plate', 'gray', ell(300, 512, 255, 42), [300, 532]),
  field('cake-low', 'big cake', 'brown', box(105, 355, 390, 150, 10), [300, 472]),
  field('icing-low', 'icing on the big cake', 'pink', drip(100, 345, 400, 66, 5), [300, 382]),
  field('cake-top', 'small cake', 'yellow', box(175, 220, 250, 130), [300, 322]),
  field('icing-top', 'icing on the small cake', 'pink', drip(170, 210, 260, 56, 3), [300, 246]),
  ...CANDLES.map((x, i) => field(`candle-${i + 1}`, `candle ${i + 1}`, 'red', box(x - 17, 132, 34, 80), [x, 178])),
  ...CANDLES.map((x, i) => field(`flame-${i + 1}`, `flame ${i + 1}`, 'yellow', FLAME(x), [x, 100])),
], [
  { d: 'M150 460 L160 450 M210 478 L222 470 M385 470 L396 478 M445 450 L455 460 M205 318 L215 308 M385 308 L395 318', width: 7 },
])

const cupcake = draw('cupcake', 'Cupcake', [
  wall('sky'), floor('table', 'purple', 500),
  f('wrapper', 'yellow', poly([145, 370], [455, 370], [410, 570], [190, 570])),
  f('lower icing', 'pink', 'M160 400 C80 400 75 310 150 300 C190 270 410 270 450 300 C525 310 520 400 440 400Z'),
  f('middle icing', 'orange', 'M200 310 C130 305 135 225 200 220 C240 195 360 195 400 220 C465 225 470 305 400 310Z'),
  f('top icing', 'pink', 'M240 228 C185 222 195 160 240 150 C255 95 345 95 360 150 C405 160 415 222 360 228Z'),
  f('cherry', 'red', disc(300, 85, 40)),
  f('left star', 'yellow', star(80, 130, 48)), f('right star', 'yellow', star(520, 130, 48)),
], [ink('M205 400 L228 570 M268 400 L274 570 M332 400 L326 570 M395 400 L372 570', 5), ink('M302 46 C305 28 322 18 345 20'), ink('M215 345 L232 335 M300 365 L318 365 M385 335 L400 345 M250 262 L262 250 M345 255 L358 265 M290 180 L305 172', 7)])

const pizza = draw('pizza', 'Pizza', [
  wall('sky'), f('plate', 'gray', disc(300, 320, 270)),
  f('cheese', 'yellow', 'M95 175 L505 175 L318 555 C308 570 292 570 282 555Z'),
  f('first pepperoni', 'red', disc(200, 262, 42)), f('second pepperoni', 'red', disc(345, 250, 42)), f('third pepperoni', 'red', disc(290, 385, 42)),
  f('first olive', 'purple', disc(270, 300, 25)), f('second olive', 'purple', disc(425, 235, 25)), f('third olive', 'purple', disc(300, 480, 24)),
  f('first basil leaf', 'green', 'M335 340 C350 305 395 305 410 325 C395 360 360 365 335 340Z'), f('second basil leaf', 'green', 'M215 345 C190 320 200 330 185 312 C215 295 250 325 245 355Z'),
  f('crust', 'orange', 'M75 185 C55 95 545 95 525 185 C520 215 80 215 75 185Z'),
], [solid(disc(270, 300, 6)), solid(disc(425, 235, 6)), solid(disc(300, 480, 6)), ink('M150 155 L170 150 M260 138 L280 137 M380 142 L400 146 M460 160 L472 166', 6)])

const burger = draw('burger', 'Hamburger', [
  wall('sky'), floor('table', 'purple', 480), f('plate', 'sky', oval(300, 525, 265, 48)),
  f('bottom bun', 'orange', 'M110 440 L490 440 C495 510 460 520 420 520 L180 520 C140 520 105 510 110 440Z'),
  f('meat', 'brown', box(88, 372, 424, 72, 34)),
  f('cheese', 'yellow', 'M95 335 L505 335 L505 375 L440 375 L390 420 L340 375 L95 375Z'),
  f('tomato', 'red', box(100, 292, 400, 50, 24)),
  f('lettuce', 'green', drip(80, 238, 440, 52, 7)),
  f('top bun', 'orange', 'M100 255 C90 40 510 40 500 255Z'),
  f('flag', 'red', 'M300 95 L300 18 L395 42 L300 66Z'),
], [ink('M300 18 L300 95', 8), ink('M190 165 L202 155 M250 125 L262 118 M240 195 L255 190 M325 160 L340 165 M390 135 L402 145 M410 200 L422 208 M320 215 L335 212', 7)])

const apple = draw('apple', 'Apple', [
  wall('sky'), floor('table', 'orange', 480),
  f('stem', 'brown', 'M282 185 C285 130 270 95 240 65 L282 45 C315 85 325 130 318 185Z'),
  f('leaf', 'green', 'M318 125 C340 50 430 30 500 60 C480 135 395 165 318 125Z'),
  f('apple', 'red', 'M300 185 C255 125 90 130 90 300 C90 440 190 565 262 550 C288 543 312 543 338 550 C410 565 510 440 510 300 C510 130 345 125 300 185Z'),
  f('hole', 'brown', disc(385, 365, 50)),
  f('worm', 'green', 'M362 385 C365 330 385 290 430 285 L452 330 C420 335 412 355 408 385Z'), f('head of the worm', 'yellow', disc(455, 292, 42)),
  f('small apple', 'yellow', 'M72 455 C55 430 15 440 18 485 C20 530 50 550 72 540 C95 550 125 530 127 485 C130 440 90 430 72 455Z'),
], [eyes(14, 285, 6, 460), smile(460, 303, 16), ink('M330 122 L460 78', 5), ink('M150 270 C155 230 175 205 205 198'), ink('M72 455 C72 440 76 430 84 422')])

const strawberry = draw('strawberry', 'Strawberry', [
  wall('sky'), ground('grass', 'green', 500),
  f('strawberry', 'red', 'M300 150 C420 110 520 170 505 290 C490 420 370 555 300 560 C230 555 110 420 95 290 C80 170 180 110 300 150Z'),
  ...([[190, 260], [300, 275], [410, 260], [235, 370], [365, 370], [300, 465]] as const).map(([x, y], i) => f(`seed ${i + 1}`, 'yellow', oval(x, y, 23, 30))),
  pair('side leaf', 'green', 'M300 150 C250 90 150 90 100 150 C140 175 165 175 170 215 C220 215 260 195 300 150Z'),
  f('middle leaf', 'green', 'M300 135 C255 165 260 205 300 240 C340 205 345 165 300 135Z'),
  f('stem', 'green', 'M280 145 C280 95 270 60 245 35 L290 20 C318 55 325 100 320 145Z'),
  f('flower', 'pink', flower(75, 510, 56)), f('middle of the flower', 'yellow', disc(75, 510, 24)),
  f('ladybird', 'orange', 'M455 560 C455 490 565 490 565 560Z'),
], [ink('M510 508 L510 560', 5), solid(disc(485, 542, 6)), solid(disc(535, 542, 6)), solid(disc(576, 548, 14))])

const watermelon = draw('watermelon', 'Watermelon', [
  wall('sky'), floor('table', 'orange', 470), f('plate', 'purple', oval(300, 530, 240, 46)),
  f('peel', 'green', 'M35 200 L565 200 C565 400 440 530 300 530 C160 530 35 400 35 200Z'),
  f('rind', 'yellow', 'M75 200 L525 200 C525 370 420 485 300 485 C180 485 75 370 75 200Z'),
  f('fruit', 'red', 'M110 200 L490 200 C490 345 400 445 300 445 C200 445 110 345 110 200Z'),
  ...([[195, 255], [300, 260], [405, 255], [245, 340], [355, 340]] as const).map(([x, y], i) => f(`seed ${i + 1}`, 'brown', shift('M0 -30 C28 0 26 28 0 28 C-26 28 -28 0 0 -30Z', x, y))),
  f('sun', 'yellow', disc(300, 85, 52)),
], [ink('M300 18 L300 6 M365 45 L375 36 M235 45 L225 36 M385 90 L398 90 M215 90 L202 90', 7), paper(cloud(95, 90, 0.75)), paper(cloud(505, 90, 0.75))])

const donut = draw('donut', 'Donut', [
  wall('purple'), f('plate', 'sky', disc(300, 300, 285)),
  f('donut', 'orange', disc(300, 300, 232)), f('icing', 'pink', flower(300, 300, 212, 11)), f('hole', 'sky', disc(300, 300, 68)),
  ...([[180, 210, 30, 'yellow'], [300, 150, 80, 'green'], [420, 210, -40, 'blue'], [445, 330, 70, 'yellow'], [370, 430, 20, 'green'], [235, 440, -30, 'blue'], [152, 335, 85, 'yellow']] as const)
    .map(([x, y, a, c], i) => f(`sprinkle ${i + 1}`, c, rot(box(x - 34, y - 17, 68, 34, 16), a, x, y))),
], [])

const pineapple = draw('pineapple', 'Pineapple', [
  wall('sky'), floor('beach', 'orange', 480),
  pair('outer leaf', 'green', petal(300, 235, -145, 20, 200, 48)), pair('inner leaf', 'green', petal(300, 235, -117, 20, 215, 50)), f('middle leaf', 'green', petal(300, 235, -90, 20, 222, 52)),
  f('pineapple', 'yellow', oval(300, 385, 150, 185)),
  f('left glass', 'blue', 'M160 315 L290 315 C295 385 270 405 225 405 C180 405 158 385 160 315Z'), f('right glass', 'blue', 'M310 315 L440 315 C442 385 420 405 375 405 C330 405 305 385 310 315Z'),
  f('ball', 'red', disc(85, 520, 52)), f('starfish', 'pink', star(515, 530, 54)),
], [ink('M285 325 L315 325', 10), smile(300, 440, 44), ink('M215 255 L265 215 M250 280 L330 215 M320 285 L375 235 M205 480 L255 540 M345 540 L395 480 M250 500 L290 555 M310 555 L350 500', 5), ink('M45 490 C75 500 105 500 130 492 M42 548 C75 538 105 538 128 548', 4)])

const lollipop = draw('lollipop', 'Lollipop', [
  wall('sky'), ground('candy hill', 'green', 520),
  f('stick', 'gray', box(280, 400, 40, 180, 8)),
  f('outer ring', 'red', disc(300, 225, 205)), f('second ring', 'yellow', disc(300, 225, 160)), f('third ring', 'pink', disc(300, 225, 115)), f('fourth ring', 'purple', disc(300, 225, 70)), f('middle', 'yellow', disc(300, 225, 28)),
  pair('bow', 'purple', 'M300 465 C235 400 150 410 155 468 C155 525 240 530 300 465Z'), f('knot', 'red', disc(300, 466, 30)),
  f('left candy', 'pink', disc(60, 440, 40)), f('right candy', 'yellow', disc(540, 440, 40)),
], [ink('M165 130 C185 95 215 70 250 58', 7), ink('M35 415 L85 465 M515 465 L565 415', 5)])

const popcorn = draw('popcorn', 'Popcorn', [
  wall('blue'), floor('floor', 'purple', 520),
  ...([[300, 55, 48], [360, 100, 60], [240, 100, 60], [420, 185, 62], [300, 170, 66], [180, 185, 62]] as const)
    .map(([x, y, r], i) => f(`popcorn ${i + 1}`, i % 2 ? 'orange' : 'yellow', flower(x, y, r, 5))),
  f('first stripe', 'red', poly([120, 215], [192, 215], [216, 565], [165, 565])), f('second stripe', 'sky', poly([192, 215], [264, 215], [272, 565], [216, 565])), f('third stripe', 'red', poly([264, 215], [336, 215], [328, 565], [272, 565])), f('fourth stripe', 'sky', poly([336, 215], [408, 215], [384, 565], [328, 565])), f('fifth stripe', 'red', poly([408, 215], [480, 215], [435, 565], [384, 565])),
  f('label', 'yellow', oval(300, 395, 92, 62)),
  f('ticket', 'pink', rot(box(25, 490, 125, 68, 8), -12, 88, 524)), f('fallen popcorn', 'yellow', flower(520, 530, 48, 5)),
], [eyes(28, 385, 9), smile(300, 402, 28), ink('M62 512 L112 502 M66 534 L116 524', 5), sparks([70, 90], [530, 90], [60, 300], [540, 300])])

export const FOOD: Picture[] = [
  icecream, cake, cupcake, pizza, burger, apple, strawberry, watermelon, donut, pineapple, lollipop, popcorn,
]
