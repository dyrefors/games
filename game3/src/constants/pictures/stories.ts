import type { Picture } from '../../types/game.ts'
import {
  SHEET, bigEyes, box, circ, disc, draw, ell, eyes, f, field, floor, ground, ink, mirror, oval, pair,
  picture, poly, rot, shift, sky, smile, solid, sparks, star, wall,
} from './shapes.ts'

const DINO_BODY =
  'M40 432 C110 440 130 365 190 332 C240 300 320 292 372 306 C405 270 392 195 415 150 C432 98 482 82 526 102 C570 122 576 170 545 184 C520 196 494 188 482 202 C472 262 498 335 468 402 L468 505 L396 505 L392 448 C350 460 295 460 258 446 L254 505 L182 505 L180 432 C140 462 85 468 40 432Z'
const dino: Picture = {
  id: 'dino',
  name: 'Dinosaur',
  palette: ['sky', 'green', 'purple', 'orange', 'yellow', 'brown', 'red'],
  fields: [
    { id: 'sky', label: 'sky', color: 'sky', d: SHEET, badge: [70, 100] },
    { id: 'sun', label: 'sun', color: 'yellow', d: circ(325, 92, 56), badge: [325, 92] },
    { id: 'volcano', label: 'volcano', color: 'brown', d: 'M5 480 C60 400 95 290 112 180 L208 180 C225 290 260 400 315 480Z', badge: [84, 378] },
    { id: 'lava', label: 'lava', color: 'red', d: 'M106 215 L112 180 C105 150 135 160 140 135 C155 115 175 130 178 148 C200 145 215 160 208 180 L214 215 C222 262 190 262 186 232 C178 215 168 225 168 255 C165 298 138 298 138 255 C136 228 124 228 120 245 C108 262 100 245 106 215Z', badge: [160, 187] },
    { id: 'ground', label: 'grass', color: 'green', d: 'M0 462 C150 435 420 435 600 465 L600 600 L0 600Z', badge: [325, 545] },
    { id: 'spike-1', label: 'first spike', color: 'orange', d: 'M118 395 L120 298 L198 334Z', badge: [143, 343] },
    { id: 'spike-2', label: 'second spike', color: 'orange', d: 'M194 342 L206 240 L272 314Z', badge: [221, 297] },
    { id: 'spike-3', label: 'third spike', color: 'orange', d: 'M274 316 L314 214 L354 314Z', badge: [314, 277] },
    { id: 'spike-4', label: 'neck spike', color: 'orange', d: 'M394 280 L322 212 L418 160Z', badge: [373, 214] },
    { id: 'body', label: 'dinosaur', color: 'purple', d: DINO_BODY, badge: [290, 355] },
    { id: 'belly', label: 'belly', color: 'yellow', d: 'M190 462 C250 385 400 420 458 230 L540 230 L520 425 C440 470 300 480 190 462Z', badge: [420, 400], clipTo: 'body' },
    { id: 'egg', label: 'egg', color: 'orange', d: ell(535, 512, 36, 46), badge: [535, 518] },
  ],
  details: [
    { d: circ(484, 132, 15), fill: 'paper' },
    { d: circ(488, 133, 7), fill: 'ink' },
    { d: 'M508 160 C525 166 542 160 552 148', width: 5 },
    { d: circ(544, 126, 3), fill: 'ink', width: 2 },
    { d: 'M200 505 L200 492 M218 505 L218 492 M414 505 L414 492 M432 505 L432 492', width: 4 },
  ],
}

const ARM = 'M185 280 L112 280 C95 280 92 290 92 305 L92 410 L150 410 L150 335 L185 335Z'
const LEG = box(212, 440, 66, 95)
const SHOE = 'M178 575 L178 550 C185 522 285 522 290 550 L290 575Z'
const robot = picture('robot', 'Robot', [
  field('wall', 'wall', 'purple', SHEET, [75, 85]),
  field('floor', 'floor', 'gray', box(-10, 500, 620, 120), [80, 555]),
  field('antenna', 'antenna', 'red', circ(300, 40, 27), [300, 40]),
  field('head', 'head', 'sky', box(200, 92, 200, 142, 22), [300, 120]),
  field('eye-left', 'left eye', 'yellow', circ(248, 155, 30), [248, 155]),
  field('eye-right', 'right eye', 'yellow', circ(352, 155, 30), [352, 155]),
  field('leg-left', 'left leg', 'orange', LEG, [245, 486]),
  field('leg-right', 'right leg', 'orange', mirror(LEG), [355, 486]),
  field('arm-left', 'left arm', 'orange', ARM, [121, 345]),
  field('arm-right', 'right arm', 'orange', mirror(ARM), [479, 345]),
  field('hand-left', 'left hand', 'red', circ(121, 430, 34), [121, 430]),
  field('hand-right', 'right hand', 'red', circ(479, 430, 34), [479, 430]),
  field('body', 'body', 'blue', box(180, 258, 240, 192, 18), [300, 425]),
  field('screen', 'screen', 'sky', box(215, 285, 170, 110, 10), [250, 340]),
  field('heart', 'heart', 'red', 'M325 385 C255 335 290 290 325 320 C360 290 395 335 325 385Z', [325, 340]),
  field('shoe-left', 'left shoe', 'yellow', SHOE, [234, 554]),
  field('shoe-right', 'right shoe', 'yellow', mirror(SHOE), [366, 554]),
], [
  { d: 'M300 67 L300 92', width: 9 },
  { d: 'M272 234 L272 258 M300 234 L300 258 M328 234 L328 258', width: 7 },
  { d: box(250, 196, 100, 22, 6), fill: 'paper' },
  { d: 'M275 196 L275 218 M300 196 L300 218 M325 196 L325 218', width: 4 },
])

const unicorn = draw('unicorn', 'Unicorn', [
  sky('blue'),
  f('mane', 'purple', 'M300 120 C150 95 95 260 118 420 C108 520 175 560 240 520 L240 430 L360 430 L360 520 C425 560 492 520 482 420 C505 260 450 95 300 120Z'),
  f('neck', 'pink', 'M240 380 L360 380 C370 470 420 520 440 610 L160 610 C180 520 230 470 240 380Z'),
  pair('ear', 'pink', 'M215 180 C190 130 195 90 215 75 C250 95 270 125 275 160Z'),
  f('head', 'pink', 'M300 145 C388 145 408 220 390 295 C380 375 372 440 300 440 C228 440 220 375 210 295 C192 220 212 145 300 145Z'),
  f('muzzle', 'peach', oval(300, 392, 84, 58)),
  f('horn', 'yellow', poly([265, 172], [300, 12], [335, 172])),
  f('left fringe', 'sky', 'M302 150 C235 140 200 190 205 250 C255 245 305 210 302 150Z'), f('right fringe', 'orange', 'M298 150 C365 140 400 190 395 250 C345 245 295 210 298 150Z'),
  f('left star', 'yellow', star(70, 110, 48)), f('right star', 'yellow', star(530, 110, 48)),
  f('heart', 'orange', 'M300 585 C240 540 265 495 300 520 C335 495 360 540 300 585Z'),
], [eyes(52, 300, 13), ink('M232 285 L218 275 M368 285 L382 275', 5), solid(oval(275, 382, 7, 10)), solid(oval(325, 382, 7, 10)), smile(300, 408, 32), ink('M283 110 L322 92 M276 142 L330 122', 5), sparks([60, 260], [540, 260], [60, 480], [540, 480])])

const dragon = draw('dragon', 'Dragon', [
  sky(), ground('ground', 'brown', 480),
  pair('wing', 'purple', 'M215 340 C170 210 90 170 15 190 C40 230 25 260 20 295 C60 290 75 320 75 355 C110 345 130 375 135 410 C165 400 195 410 215 430Z'),
  f('tail', 'green', 'M390 470 C470 520 530 480 525 420 L500 425 L545 360 L585 425 L560 425 C570 540 460 590 370 545Z'),
  f('body', 'green', oval(300, 430, 125, 130)), f('tummy', 'yellow', oval(300, 445, 72, 95)),
  pair('foot', 'green', oval(225, 555, 58, 30)),
  pair('horn', 'orange', 'M235 130 C200 100 195 55 210 25 C245 45 275 75 285 115Z'),
  f('head', 'green', 'M300 95 C395 95 415 165 395 215 C425 240 420 315 300 315 C180 315 175 240 205 215 C185 165 205 95 300 95Z'),
  pair('spike', 'orange', 'M205 160 L150 150 L195 215Z'),
  f('egg', 'red', oval(80, 520, 45, 56)),
], [bigEyes(48, 170, 24), solid(oval(272, 248, 9, 11)), solid(oval(328, 248, 9, 11)), smile(300, 272, 50), ink('M240 415 C280 425 320 425 360 415 M232 455 C275 467 325 467 368 455 M240 495 C280 505 320 505 360 495', 5), solid(disc(65, 505, 6)), solid(disc(92, 535, 6))])

const alien = draw('alien', 'Alien', [
  sky('blue'), ground('planet', 'purple', 470),
  f('ringed planet', 'orange', disc(95, 110, 58)), f('star', 'yellow', star(515, 100, 56)),
  pair('antenna', 'yellow', disc(215, 48, 28)),
  pair('arm', 'green', 'M225 400 C160 400 120 360 115 305 C108 275 65 285 70 320 C75 410 140 460 225 460Z'),
  f('suit', 'red', 'M300 350 C385 350 395 440 400 530 L200 530 C205 440 215 350 300 350Z'),
  pair('boot', 'yellow', 'M205 525 L285 525 L285 575 L165 575 C165 550 185 545 205 540Z'),
  f('head', 'green', 'M300 95 C430 95 465 190 430 270 C400 340 350 385 300 385 C250 385 200 340 170 270 C135 190 170 95 300 95Z'),
  pair('eye', 'sky', rot(oval(228, 235, 40, 58), -25, 228, 235)), f('middle eye', 'sky', oval(300, 160, 40, 44)),
  f('badge', 'yellow', star(300, 450, 46)),
], [solid(disc(238, 250, 14)), solid(disc(362, 250, 14)), solid(disc(300, 172, 13)), smile(300, 325, 36), ink('M245 108 L222 74 M355 108 L378 74', 8), ink('M25 140 C60 160 150 120 168 78', 9), ink(oval(70, 540, 26, 9), 4), ink(oval(520, 530, 32, 11), 4), sparks([510, 230], [60, 230])])

const PUMPKIN = (x: number, y: number, s: number) => ({
  side: shift('M0 -60 C-50 -80 -105 -50 -105 5 C-105 60 -50 80 0 62 C50 80 105 60 105 5 C105 -50 50 -80 0 -60Z', x, y, s),
  middle: shift('M0 -62 C45 -62 50 62 0 64 C-50 62 -45 -62 0 -62Z', x, y, s),
  stem: shift('M-16 -55 L-20 -95 L18 -105 L16 -55Z', x, y, s),
})
const big = PUMPKIN(465, 480, 1)
const small = PUMPKIN(90, 515, 0.72)
const ghost = draw('ghost', 'Friendly ghost', [
  sky('purple'), f('moon', 'yellow', disc(500, 100, 62)), ground('grass', 'green', 470),
  f('ghost', 'sky', 'M270 60 C400 60 415 190 415 300 L430 500 C400 540 375 490 345 495 C315 545 285 545 270 500 C245 545 215 540 195 495 C165 490 140 540 110 500 L125 300 C125 190 140 60 270 60Z'),
  f('left cheek', 'pink', disc(185, 250, 26)), f('right cheek', 'pink', disc(355, 250, 26)),
  f('bow tie', 'red', 'M270 340 L205 305 L205 385 L270 352 L335 385 L335 305Z'),
  f('big pumpkin stem', 'green', big.stem), f('big pumpkin', 'orange', big.side), f('middle of the big pumpkin', 'yellow', big.middle),
  f('small pumpkin stem', 'green', small.stem), f('small pumpkin', 'orange', small.side), f('middle of the small pumpkin', 'yellow', small.middle),
], [eyes(45, 190, 18, 270), smile(270, 245, 38), solid('M70 110 C85 85 100 100 105 110 C110 100 125 85 140 110 C128 108 118 115 105 128 C92 115 82 108 70 110Z'), sparks([60, 220], [420, 50], [550, 250], [470, 280])])

const treasure = draw('treasure', 'Treasure', [
  sky(), f('sea', 'blue', box(-10, 200, 620, 160)), ground('sand', 'yellow', 350),
  f('lid', 'brown', 'M95 285 C95 120 505 120 505 285Z'),
  pair('lid band', 'gray', box(150, 100, 48, 200), 'lid'),
  f('gold', 'yellow', 'M115 340 C120 290 170 300 190 270 C230 235 265 265 300 245 C345 235 370 265 410 270 C440 290 480 295 485 340Z'),
  f('red gem', 'red', poly([205, 275], [250, 275], [272, 305], [228, 350], [183, 305])), f('green gem', 'green', poly([305, 262], [350, 262], [372, 292], [328, 340], [283, 292])), f('blue gem', 'blue', disc(425, 310, 34)),
  f('chest', 'brown', box(85, 335, 430, 190, 8)),
  pair('chest band', 'gray', box(150, 335, 48, 190)),
  f('lock', 'yellow', box(262, 330, 76, 84, 10)),
  f('coin', 'yellow', disc(60, 545, 38)), f('starfish', 'red', star(535, 550, 44)),
], [solid(disc(300, 362, 9)), solid(poly([295, 365], [305, 365], [309, 392], [291, 392])), ink('M85 430 L262 430 M338 430 L515 430', 5), ink(disc(60, 545, 22), 4), ink('M183 305 L272 305 M283 292 L372 292', 4)])

const crown = draw('crown', 'Crown', [
  wall('sky'), floor('table', 'green', 500),
  f('pillow', 'purple', 'M55 430 C40 400 75 390 100 405 C230 425 370 425 500 405 C525 390 560 400 545 430 C525 460 525 490 545 520 C560 550 525 565 500 548 C370 530 230 530 100 548 C75 565 40 550 55 520 C75 490 75 460 55 430Z'),
  f('crown', 'yellow', poly([115, 420], [75, 160], [195, 270], [300, 90], [405, 270], [525, 160], [485, 420])),
  f('band', 'orange', box(105, 355, 390, 76, 12)),
  f('left ball', 'red', disc(75, 145, 34)), f('middle ball', 'red', disc(300, 72, 38)), f('right ball', 'red', disc(525, 145, 34)),
  f('first jewel', 'green', disc(170, 393, 28)), f('second jewel', 'blue', disc(257, 393, 28)), f('third jewel', 'green', disc(343, 393, 28)), f('fourth jewel', 'blue', disc(430, 393, 28)),
  f('big jewel', 'purple', poly([300, 190], [345, 260], [300, 330], [255, 260])),
], [ink('M255 260 L345 260', 4), sparks([180, 90], [420, 90], [60, 300], [540, 300])])

const teddy = draw('teddy', 'Teddy bear', [
  wall('pink'), f('rug', 'yellow', oval(300, 555, 275, 48)),
  f('balloon', 'red', oval(515, 130, 62, 78)),
  f('body', 'brown', oval(300, 435, 125, 120)), f('tummy', 'peach', oval(300, 450, 80, 82)),
  pair('arm', 'brown', rot(oval(178, 400, 42, 78), 40, 178, 400)),
  pair('ear', 'brown', disc(198, 105, 54)), pair('inside of the ear', 'peach', disc(198, 105, 28)),
  f('head', 'brown', disc(300, 200, 130)), f('muzzle', 'peach', oval(300, 245, 66, 50)),
  pair('leg', 'brown', disc(180, 520, 60)), pair('paw', 'peach', disc(180, 520, 32)),
  f('bow', 'blue', 'M300 335 L232 300 L232 380 L300 348 L368 380 L368 300Z'),
  f('heart', 'red', 'M300 515 C225 465 250 410 300 440 C350 410 375 465 300 515Z'),
], [eyes(48, 180, 13), solid(oval(300, 225, 22, 15)), ink('M300 240 L300 256', 5), smile(300, 256, 28), ink('M515 208 C500 260 520 300 470 340', 5), solid('M505 208 L525 208 L515 196Z')])

export const STORIES: Picture[] = [
  dino, robot, unicorn, dragon, alien, ghost, treasure, crown, teddy,
]
