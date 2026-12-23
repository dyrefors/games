import type { Picture } from '../../types/game.ts'
import {
  SHEET, box, circ, cloud, disc, dome, draw, ell, eyes, f, field, floor, flower, ground, ink, mirror, oval,
  petal, picture, poly, rot, shift, sky, smallFish, smile, solid, sparks, sun,
} from './shapes.ts'

const park = picture('park', 'Park', [
  field('sky', 'sky', 'sky', SHEET, [420, 60]),
  field('sun', 'sun', 'yellow', circ(530, 80, 50), [530, 80]),
  field('grass', 'grass', 'green', 'M0 340 C150 310 420 310 600 345 L600 600 L0 600Z', [220, 372]),
  field('trunk', 'tree trunk', 'brown', 'M95 240 L150 240 L158 410 L85 410Z', [121, 350]),
  field('crown', 'tree top', 'green', 'M55 262 C-5 245 5 165 58 155 C58 80 175 70 192 142 C255 148 252 245 192 262 C160 290 85 290 55 262Z', [122, 185]),
  field('kite', 'kite', 'red', poly([285, 28], [330, 78], [285, 155], [240, 78]), [285, 82]),
  field('tower', 'slide tower', 'yellow', box(320, 225, 84, 205), [362, 330]),
  field('roof', 'slide roof', 'blue', poly([300, 232], [362, 145], [424, 232]), [362, 202]),
  field('slide', 'slide', 'red', 'M400 265 L446 265 C456 335 495 385 580 392 L580 436 C465 436 405 375 400 310Z', [463, 372]),
  field('path', 'path', 'gray', 'M235 600 C265 530 210 480 250 430 L312 430 C300 480 380 530 400 600Z', [306, 560]),
  field('pond', 'pond', 'blue', ell(115, 505, 98, 52), [115, 505]),
  field('ball', 'ball', 'yellow', circ(495, 525, 42), [495, 525]),
], [
  { d: 'M285 155 C305 175 265 190 288 215 M285 28 L285 60 M285 104 L285 155', width: 4 },
  { d: 'M320 270 L404 270 M320 380 L404 380 M320 405 L404 405', width: 5 },
  { d: 'M55 495 C70 485 80 485 95 495 M130 530 C145 520 155 520 170 530', width: 5 },
  { d: 'M40 440 L46 424 L54 440 M560 480 L566 464 L574 480 M430 570 L436 554 L444 570', width: 5 },
])

const TOWER = 'M85 250 L195 250 L195 505 L85 505Z'
const ROOF = 'M62 250 L140 105 L218 250Z'
const castle: Picture = {
  id: 'castle',
  name: 'Castle',
  palette: ['sky', 'green', 'pink', 'purple', 'red', 'yellow', 'brown'],
  fields: [
    { id: 'sky', label: 'sky', color: 'sky', d: SHEET, badge: [70, 70] },
    { id: 'hill', label: 'hill', color: 'green', d: 'M0 470 C180 400 420 400 600 470 L600 600 L0 600Z', badge: [95, 552] },
    { id: 'keep', label: 'middle tower', color: 'purple', d: 'M232 200 L368 200 L368 360 L232 360Z', badge: [255, 300] },
    { id: 'keep-roof', label: 'middle roof', color: 'red', d: 'M205 200 L300 65 L395 200Z', badge: [300, 155] },
    { id: 'flag', label: 'flag', color: 'yellow', d: 'M300 65 L300 6 L392 32 L300 58Z', badge: [326, 32] },
    { id: 'tower-left', label: 'left tower', color: 'purple', d: TOWER, badge: [140, 440] },
    { id: 'tower-right', label: 'right tower', color: 'purple', d: mirror(TOWER), badge: [460, 440] },
    { id: 'roof-left', label: 'left roof', color: 'red', d: ROOF, badge: [140, 205] },
    { id: 'roof-right', label: 'right roof', color: 'red', d: mirror(ROOF), badge: [460, 205] },
    { id: 'wall', label: 'wall', color: 'pink', d: 'M195 505 L195 325 L230 325 L230 352 L265 352 L265 325 L335 325 L335 352 L370 352 L370 325 L405 325 L405 505Z', badge: [224, 400] },
    { id: 'path', label: 'path', color: 'yellow', d: 'M245 505 L355 505 C365 545 400 570 425 600 L175 600 C200 570 235 545 245 505Z', badge: [300, 555] },
    { id: 'door', label: 'door', color: 'brown', d: 'M245 505 L245 430 C245 360 355 360 355 430 L355 505Z', badge: [300, 440] },
    { id: 'window-left', label: 'left window', color: 'yellow', d: 'M112 365 L112 320 C112 282 168 282 168 320 L168 365Z', badge: [140, 330] },
    { id: 'window-right', label: 'right window', color: 'yellow', d: 'M432 365 L432 320 C432 282 488 282 488 320 L488 365Z', badge: [460, 330] },
    { id: 'window-middle', label: 'round window', color: 'pink', d: circ(300, 255, 32), badge: [300, 255] },
  ],
  details: [
    { d: circ(335, 455, 5), fill: 'ink' },
    { d: 'M272 384 L272 415 M272 465 L272 505 M328 384 L328 415 M328 480 L328 505', width: 4 },
    { d: 'M208 450 L226 450 M216 474 L234 474 M374 450 L392 450 M366 474 L384 474', width: 4 },
  ],
}

const rainbow = picture('rainbow', 'Rainbow', [
  field('sky', 'sky', 'sky', SHEET, [300, 60]),
  field('sun', 'sun', 'yellow', circ(75, 78, 52), [75, 78]),
  field('band-1', 'outer band', 'red', dome(300, 430, 278), [300, 175]),
  field('band-2', 'second band', 'orange', dome(300, 430, 232), [300, 221]),
  field('band-3', 'third band', 'yellow', dome(300, 430, 186), [300, 267]),
  field('band-4', 'fourth band', 'green', dome(300, 430, 140), [300, 313]),
  field('band-5', 'inner band', 'blue', dome(300, 430, 94), [300, 359]),
  field('hole', 'sky under the rainbow', 'sky', dome(300, 430, 48), [300, 404]),
  field('grass', 'grass', 'green', 'M0 440 C150 415 450 415 600 440 L600 600 L0 600Z', [300, 475]),
  field('flower-left', 'left flower', 'purple', flower(165, 535, 62), [165, 494]),
  field('flower-left-middle', 'middle of the left flower', 'yellow', circ(165, 538, 22), [165, 538]),
  field('flower-right', 'right flower', 'purple', flower(435, 535, 62), [435, 494]),
  field('flower-right-middle', 'middle of the right flower', 'yellow', circ(435, 538, 22), [435, 538]),
], [
  { d: cloud(105, 425, 1.15), fill: 'paper' },
  { d: cloud(495, 425, 1.15), fill: 'paper' },
])

const PETALS = [-90, -30, 30, 90, 150, 210]
const LEAF = 'M304 445 C320 365 410 345 462 362 C452 430 380 465 304 445Z'
const sunflower = picture('flower', 'Flower', [
  field('wall', 'wall', 'sky', SHEET, [75, 85]),
  field('table', 'table', 'purple', box(-10, 510, 620, 110), [80, 560]),
  field('stem', 'stem', 'green', box(284, 300, 32, 170), [300, 400]),
  field('leaf-left', 'left leaf', 'green', mirror(LEAF), [212, 405]),
  field('leaf-right', 'right leaf', 'green', LEAF, [388, 405]),
  ...PETALS.map((angle, i) => {
    const a = (angle * Math.PI) / 180
    const badge: [number, number] = [Math.round(300 + 112 * Math.cos(a)), Math.round(195 + 112 * Math.sin(a))]
    return field(`petal-${i + 1}`, `petal ${i + 1}`, i % 2 ? 'orange' : 'pink', petal(300, 195, angle, 30, 172, 92), badge)
  }),
  field('middle', 'middle', 'yellow', circ(300, 195, 58), [300, 180]),
  field('pot', 'flower pot', 'red', 'M218 480 L382 480 L360 580 L240 580Z', [300, 545]),
  field('pot-edge', 'edge of the pot', 'orange', box(200, 450, 200, 46, 8), [300, 473]),
], [
  { d: circ(280, 212, 6), fill: 'ink' },
  { d: circ(320, 212, 6), fill: 'ink' },
  { d: 'M282 228 C292 238 308 238 318 228', width: 5 },
  { d: 'M330 425 C360 400 400 385 430 380 M270 425 C240 400 200 385 170 380', width: 4 },
])

const house = draw('house', 'House', [
  sky(), sun(75, 75), ground('grass', 'green', 440),
  f('smoke', 'gray', cloud(470, 62, 0.8)), f('chimney', 'brown', box(400, 105, 58, 130)),
  f('house', 'yellow', box(120, 270, 360, 240)), f('roof', 'red', poly([75, 280], [300, 85], [525, 280])),
  f('round window', 'sky', disc(300, 205, 34)),
  f('left window', 'sky', box(150, 320, 82, 82)), f('right window', 'sky', box(368, 320, 82, 82)),
  f('door', 'blue', box(258, 345, 84, 165, 6)),
  f('path', 'gray', 'M258 510 L342 510 C350 550 390 575 410 610 L190 610 C210 575 250 550 258 510Z'),
  f('left bush', 'green', flower(75, 500, 62, 7)), f('right bush', 'green', flower(530, 500, 62, 7)),
], [ink('M191 320 L191 402 M150 361 L232 361 M409 320 L409 402 M368 361 L450 361', 5), solid(disc(325, 430, 7)), solid(disc(55, 490, 6)), solid(disc(90, 515, 6)), solid(disc(515, 515, 6)), solid(disc(550, 490, 6))])

const barn = draw('barn', 'Farm', [
  sky(), sun(300, 62), ground('field', 'green', 400),
  f('silo', 'gray', box(470, 210, 95, 270)), f('silo roof', 'red', 'M460 215 C460 125 575 125 575 215Z'),
  f('barn', 'red', poly([75, 490], [75, 270], [260, 165], [445, 270], [445, 490])),
  f('barn roof', 'brown', poly([40, 285], [80, 215], [260, 118], [440, 215], [480, 285], [430, 285], [260, 185], [90, 285])),
  f('hay window', 'yellow', disc(260, 262, 40)),
  f('left door', 'orange', box(165, 335, 95, 155)), f('right door', 'orange', box(260, 335, 95, 155)),
  f('hay bale', 'yellow', disc(85, 520, 58)),
  f('fence', 'brown', box(330, 535, 290, 34)),
], [ink('M165 335 L260 490 M260 335 L165 490 M260 335 L355 490 M355 335 L260 490', 5), ink(disc(85, 520, 34), 5), ink(disc(85, 520, 12), 5), ink('M370 515 L370 595 M450 515 L450 595 M530 515 L530 595', 12), ink('M470 280 L565 280 M470 345 L565 345 M470 410 L565 410', 5)])

const TOWER_L = 'M225 500 L250 190 L350 190 L375 500Z'
const lighthouse = draw('lighthouse', 'Lighthouse', [
  sky(), f('left light beam', 'yellow', poly([265, 140], [-10, 60], [-10, 225])), f('right light beam', 'yellow', poly([335, 140], [610, 60], [610, 225])),
  floor('sea', 'blue', 430),
  f('rock', 'brown', 'M90 560 C100 480 170 495 200 465 L400 465 C430 495 500 480 510 560Z'),
  f('lighthouse', 'orange', TOWER_L),
  f('first red stripe', 'red', box(200, 190, 200, 72), 'lighthouse'), f('second red stripe', 'red', box(200, 335, 200, 72), 'lighthouse'),
  f('lamp', 'yellow', box(262, 105, 76, 72)), f('balcony', 'gray', box(225, 168, 150, 34, 8)),
  f('roof', 'red', poly([240, 110], [300, 35], [360, 110])),
  f('door', 'brown', 'M272 500 L272 460 C272 420 328 420 328 460 L328 500Z'),
  f('waves', 'blue', 'M0 550 C50 520 110 520 150 548 C200 520 260 520 300 548 C350 520 410 520 450 548 C490 520 550 520 600 550 L600 610 L0 610Z'),
  f('boat', 'red', 'M470 440 L580 440 C575 480 555 490 530 490 L515 490 C490 488 475 475 470 440Z'),
  f('sail', 'orange', poly([525, 430], [525, 320], [590, 430])),
], [ink('M525 320 L525 440', 7), ink('M300 35 L300 12', 7), ink('M50 480 C65 470 80 470 95 480', 5)])

const mushroom = draw('mushroom-house', 'Mushroom house', [
  sky(), ground('grass', 'green', 460),
  f('chimney', 'orange', box(425, 60, 54, 120)),
  f('stem', 'peach', 'M205 290 L395 290 C400 380 440 470 430 540 L170 540 C160 470 200 380 205 290Z'),
  f('cap', 'red', 'M40 310 C45 40 555 40 560 310 C480 345 120 345 40 310Z'),
  f('first dot', 'yellow', oval(145, 235, 44, 38)), f('second dot', 'yellow', disc(285, 165, 46)), f('third dot', 'yellow', oval(440, 230, 46, 40)), f('fourth dot', 'yellow', oval(300, 280, 36, 26)),
  f('door', 'brown', 'M255 540 L255 440 C255 370 345 370 345 440 L345 540Z'),
  f('window', 'sky', disc(378, 440, 25)),
  f('small stem', 'peach', box(60, 500, 44, 66, 8)), f('small mushroom', 'orange', 'M18 512 C18 420 146 420 146 512Z'),
  f('flower', 'yellow', flower(515, 535, 48)),
], [solid(disc(328, 465, 7)), ink('M378 415 L378 465 M353 440 L403 440', 5), ink('M452 45 C440 30 465 25 455 8', 6), ink('M60 460 L70 455 M95 470 L105 465', 7)])

const tent = draw('tent', 'Camping', [
  sky('blue'), f('moon', 'yellow', disc(505, 85, 52)),
  f('mountains', 'purple', poly([-10, 400], [120, 200], [210, 310], [330, 160], [470, 320], [540, 250], [610, 340], [610, 430], [-10, 430])),
  ground('grass', 'green', 420),
  f('tree', 'green', poly([80, 210], [150, 440], [10, 440])), f('tree trunk', 'brown', box(62, 440, 38, 50)),
  f('tent', 'orange', poly([280, 235], [470, 510], [110, 510])), f('opening', 'yellow', poly([280, 290], [350, 510], [215, 510])),
  f('big flame', 'orange', 'M510 380 C550 430 570 470 545 510 L475 510 C450 470 480 440 510 380Z'), f('small flame', 'yellow', 'M510 450 C530 475 532 495 525 512 L495 512 C488 495 490 475 510 450Z'),
  f('log', 'brown', box(435, 508, 150, 40, 18)),
], [ink('M280 235 L265 210 M280 235 L295 210', 8), ink('M110 510 L75 530', 6), sparks([60, 70], [190, 90], [330, 60], [400, 130])])

const island = draw('island', 'Island', [
  sky(), sun(75, 80), floor('sea', 'blue', 360),
  f('sand', 'yellow', 'M60 520 C120 400 480 400 540 520 C480 565 120 565 60 520Z'),
  f('palm trunk', 'brown', 'M262 455 C280 370 285 290 265 205 L312 198 C338 290 335 380 322 455Z'),
  ...[-170, -10, -140, -40, -90].map((a, i) => f(`palm leaf ${i + 1}`, 'green', petal(288, 200, a, 0, [205, 205, 190, 190, 165][i], 50))),
  f('left coconut', 'brown', disc(262, 222, 28)), f('right coconut', 'brown', disc(318, 222, 28)),
  f('parasol', 'red', 'M365 365 C375 270 540 270 550 365Z'), f('towel', 'orange', poly([380, 470], [490, 470], [510, 505], [385, 505])),
  smallFish('fish', 'orange', 75, 560, 0.7), f('ball', 'red', disc(175, 480, 32)),
], [ink('M457 365 L450 470', 8), ink('M420 298 C408 320 405 340 405 365 M495 298 C508 320 510 340 510 365', 5), ink('M30 430 C45 420 60 420 75 430 M520 420 C535 410 550 410 565 420', 5), ink('M280 300 L330 295 M280 350 L332 348 M272 400 L328 400', 5)])

const cactus = draw('cactus', 'Desert', [
  sky('orange'), sun(300, 95),
  f('left rock', 'red', 'M-10 430 L-10 250 L40 235 L110 240 L125 330 L160 345 L175 430Z'), f('right rock', 'red', 'M425 430 L440 300 L480 290 L495 205 L570 200 L610 215 L610 430Z'),
  ground('sand', 'yellow', 430),
  f('left arm', 'green', 'M265 400 L190 400 C150 400 140 375 140 345 L140 285 C140 250 195 250 195 285 L195 340 L265 340Z'),
  f('right arm', 'green', 'M335 360 L410 360 C450 360 460 335 460 305 L460 255 C460 220 405 220 405 255 L405 300 L335 300Z'),
  f('cactus', 'green', 'M245 540 L245 220 C245 150 355 150 355 220 L355 540Z'),
  f('top flower', 'pink', flower(300, 165, 44)), f('left flower', 'pink', flower(167, 255, 36)), f('right flower', 'pink', flower(432, 225, 36)),
  f('snake', 'purple', 'M420 555 C440 510 470 510 485 540 C500 560 515 550 520 520 C515 490 575 485 580 520 C575 570 520 600 480 580 C465 570 455 565 450 580Z'),
], [ink('M280 230 L280 260 M320 280 L320 310 M280 340 L280 370 M320 400 L320 430 M280 460 L280 490', 6), solid(disc(553, 518, 6)), eyes(22, 340, 9), smile(300, 365, 24), ink('M60 520 L90 520 M120 560 L150 560 M190 520 L215 520', 5)])

const windmill = draw('windmill', 'Windmill', [
  sky(), sun(75, 75), ground('field', 'green', 450),
  f('windmill', 'brown', 'M205 530 L240 240 C240 145 360 145 360 240 L395 530Z'),
  f('door', 'purple', 'M265 530 L265 465 C265 415 335 415 335 465 L335 530Z'),
  ...[-45, 45, 135, 225].map((a, i) => f(`${['top right', 'bottom right', 'bottom left', 'top left'][i]} sail`, i % 2 ? 'orange' : 'red', rot(box(340, 170, 185, 62, 4), a, 300, 200))),
  f('hub', 'yellow', disc(300, 200, 34)),
  ...([[60, 'red'], [140, 'yellow'], [460, 'red'], [540, 'yellow']] as const).map(([x, c], i) => f(`tulip ${i + 1}`, c, shift('M-30 -28 L-14 -8 L0 -32 L14 -8 L30 -28 C36 22 18 34 0 34 C-18 34 -36 22 -30 -28Z', x, 495))),
], [ink('M60 530 L60 585 M140 530 L140 585 M460 530 L460 585 M540 530 L540 585', 8), ink('M60 570 C45 565 38 550 38 540 M140 570 C155 565 162 550 162 540 M460 570 C445 565 438 550 438 540 M540 570 C555 565 562 550 562 540', 6)])

export const PLACES: Picture[] = [
  park, castle, rainbow, sunflower, house, barn, lighthouse, mushroom, tent, island, cactus, windmill,
]
