import type { Picture } from '../../types/game.ts'
import {
  SHEET, bigEyes, box, circ, disc, draw, ell, eyes, f, field, floor, ground, ink, mirror, oval, pair,
  paper, petal, picture, shift, sky, smallFish, smile, solid, star, sun, weed,
} from './shapes.ts'

const FISH_BODY =
  'M95 300 C140 195 250 160 330 172 C400 185 445 245 465 300 C445 355 400 415 330 428 C250 440 140 405 95 300Z'
const fish: Picture = {
  id: 'fish',
  name: 'Fish',
  palette: ['sky', 'orange', 'yellow', 'green', 'pink'],
  fields: [
    { id: 'water', label: 'water', color: 'sky', d: SHEET, badge: [460, 90] },
    { id: 'sand', label: 'sand', color: 'yellow', d: 'M0 510 C140 460 220 520 330 505 C440 490 510 470 600 500 L600 600 L0 600Z', badge: [330, 555] },
    { id: 'weed-left', label: 'left seaweed', color: 'green', d: 'M45 545 C10 480 85 440 50 385 C20 335 65 290 55 235 C115 290 85 335 108 385 C135 440 80 490 115 545Z', badge: [78, 425] },
    { id: 'weed-right', label: 'right seaweed', color: 'green', d: 'M455 550 C425 505 480 480 470 430 C530 460 505 500 525 550Z', badge: [488, 512] },
    { id: 'tail', label: 'tail', color: 'pink', d: 'M435 300 C470 235 520 185 575 180 C550 230 545 265 545 300 C545 335 550 370 575 420 C520 415 470 365 435 300Z', badge: [510, 300] },
    { id: 'top-fin', label: 'top fin', color: 'pink', d: 'M205 200 C230 105 350 75 420 110 C385 145 385 185 400 220Z', badge: [315, 135] },
    { id: 'body', label: 'body', color: 'orange', d: FISH_BODY, badge: [410, 300] },
    { id: 'stripe', label: 'stripe', color: 'pink', d: 'M285 140 C335 220 335 380 285 460 L345 460 C395 380 395 220 345 140Z', badge: [352, 240], clipTo: 'body' },
    { id: 'head', label: 'head', color: 'yellow', d: 'M60 130 L205 130 C250 230 250 370 205 470 L60 470Z', badge: [200, 335], clipTo: 'body' },
    { id: 'side-fin', label: 'side fin', color: 'green', d: 'M262 300 C300 285 345 300 362 335 C345 372 300 380 262 350 C275 332 275 318 262 300Z', badge: [315, 334] },
  ],
  details: [
    { d: circ(168, 262, 25), fill: 'paper' },
    { d: circ(162, 264, 11), fill: 'ink' },
    { d: 'M108 322 C125 338 142 338 156 326' },
    { d: circ(70, 165, 16), width: 4 },
    { d: circ(105, 115, 24), width: 4 },
    { d: circ(66, 62, 12), width: 4 },
  ],
}

const FLIPPER = 'M178 280 C112 320 78 400 100 455 C150 450 182 400 195 350Z'
const penguin = picture('penguin', 'Penguin', [
  field('sky', 'sky', 'purple', SHEET, [75, 85]),
  field('ice', 'ice', 'sky', 'M0 470 C150 440 450 440 600 470 L600 600 L0 600Z', [70, 540]),
  field('flipper-left', 'left flipper', 'blue', FLIPPER, [134, 390]),
  field('flipper-right', 'right flipper', 'blue', mirror(FLIPPER), [466, 390]),
  field('body', 'body', 'blue', 'M300 110 C420 110 440 260 436 400 C432 520 370 548 300 548 C230 548 168 520 164 400 C160 260 180 110 300 110Z', [188, 430]),
  field('tummy', 'tummy', 'gray', ell(300, 442, 92, 96), [300, 450]),
  field('foot-left', 'left foot', 'orange', ell(236, 550, 54, 26), [236, 550]),
  field('foot-right', 'right foot', 'orange', ell(364, 550, 54, 26), [364, 550]),
  field('beak', 'beak', 'orange', 'M262 242 L338 242 L300 294Z', [300, 262]),
  field('scarf', 'scarf', 'red', 'M170 288 C250 328 350 328 430 288 L436 332 C350 374 250 374 164 332Z', [300, 338]),
  field('hat', 'hat', 'red', 'M186 162 C195 58 405 58 414 162Z', [300, 120]),
  field('hat-edge', 'edge of the hat', 'yellow', box(172, 142, 256, 42, 21), [300, 163]),
  field('pompom', 'pompom', 'yellow', circ(300, 62, 32), [300, 62]),
], [
  { d: circ(248, 218, 20), fill: 'paper' },
  { d: circ(352, 218, 20), fill: 'paper' },
  { d: circ(253, 220, 8), fill: 'ink' },
  { d: circ(347, 220, 8), fill: 'ink' },
  { d: 'M130 180 L130 204 M118 192 L142 192 M500 110 L500 134 M488 122 L512 122 M535 250 L535 274 M523 262 L547 262 M55 290 L55 314 M43 302 L67 302', width: 5 },
])

const whale = draw('whale', 'Whale', [
  sky(), sun(75, 75), floor('sea', 'blue', 370),
  f('water spout', 'blue', 'M225 215 C222 165 200 150 160 158 C130 110 190 70 235 110 C280 70 340 110 310 158 C270 150 250 165 250 215Z'),
  f('tail', 'purple', 'M470 380 C510 330 490 280 425 250 C450 195 515 205 535 250 C545 200 590 185 605 190 C612 270 570 340 540 400Z'),
  f('whale', 'purple', 'M50 370 C50 240 180 200 300 212 C420 225 440 330 550 335 C545 440 440 500 300 500 C140 500 50 470 50 370Z'),
  f('tummy', 'gray', 'M20 405 C180 445 380 445 560 375 L560 520 L20 520Z', 'whale'),
  f('fin', 'pink', 'M262 395 C335 395 365 455 335 515 C275 500 235 450 262 395Z'),
  f('front waves', 'sky', 'M0 520 C50 490 110 490 150 518 C200 490 260 490 300 518 C350 490 410 490 450 518 C490 490 550 490 600 520 L600 600 L0 600Z'),
  smallFish('fish', 'orange', 500, 465, 0.8),
], [solid(disc(145, 340, 12)), ink('M70 392 C95 412 130 415 160 400', 6), ink('M130 460 L240 470 M390 470 L450 455', 5)])

const ARMS = [
  'M235 385 C150 400 80 370 55 300 C40 260 95 245 108 285 C130 335 185 325 235 305Z',
  'M245 370 C205 455 130 440 95 480 C70 520 118 545 145 512 C185 478 262 500 300 390Z',
  'M262 390 C262 465 225 505 200 540 C190 585 245 590 260 552 C292 510 304 460 304 390Z',
]
const octopus = draw('octopus', 'Octopus', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 535),
  f('left seaweed', 'green', weed(70, 220 + 330, 0.55)), f('right seaweed', 'green', weed(545, 550, 0.75)),
  pair('upper arm', 'purple', ARMS[0]), pair('middle arm', 'pink', ARMS[1]), pair('lower arm', 'purple', ARMS[2]),
  f('head', 'purple', 'M300 60 C425 60 460 180 415 270 C400 310 420 335 420 370 C420 420 180 420 180 370 C180 335 200 310 185 270 C140 180 175 60 300 60Z'),
  f('first spot', 'pink', disc(225, 135, 28)), f('second spot', 'pink', disc(300, 105, 24)), f('third spot', 'pink', disc(378, 138, 28)),
  smallFish('fish', 'orange', 80, 120), smallFish('other fish', 'red', 515, 80, 0.85),
], [bigEyes(48, 235, 30), smile(300, 300, 44), ink(disc(130, 60, 9), 4), ink(disc(465, 190, 11), 4), ink(disc(490, 165, 7), 4)])

const crab = draw('crab', 'Crab', [
  sky(), sun(300, 70), f('sea', 'blue', box(-10, 190, 620, 200)), ground('beach', 'yellow', 390),
  pair('upper leg', 'orange', 'M175 400 L75 385 L35 450 L65 465 L95 425 L175 445Z'),
  pair('lower leg', 'orange', 'M195 440 L110 470 L85 540 L118 550 L138 505 L225 485Z'),
  pair('arm', 'orange', 'M168 330 L118 240 L158 222 L215 300Z'),
  pair('claw', 'red', 'M130 255 C60 230 40 140 90 85 C100 120 118 140 142 150 C142 115 160 90 188 78 C232 125 215 235 130 255Z'),
  f('shell', 'red', oval(300, 385, 165, 108)),
  f('left spot', 'orange', disc(205, 375, 26)), f('right spot', 'orange', disc(395, 375, 26)),
  f('starfish', 'purple', star(520, 545, 46)), f('seashell', 'pink', 'M35 575 C20 530 60 500 85 515 C110 500 145 530 130 575Z'),
], [ink('M262 290 L258 235 M338 290 L342 235', 9), paper(disc(256, 222, 26)), paper(disc(344, 222, 26)), solid(disc(260, 226, 10)), solid(disc(340, 226, 10)), smile(300, 400, 52),
  ink('M83 520 L83 572 M62 525 L55 572 M104 525 L112 572', 4)])

/** A wavy hanging band */
const ribbon = (x: number, y: number, h: number) => {
  const [step, w] = [h / 4, 19]
  const bend = (i: number) => (i % 2 ? -26 : 26)
  const down = [1, 2, 3, 4].map(i => `Q${x - w + bend(i)} ${y + step * (i - 0.5)} ${x - w} ${y + step * i}`)
  const up = [4, 3, 2, 1].map(i => `Q${x + w + bend(i)} ${y + step * (i - 0.5)} ${x + w} ${y + step * (i - 1)}`)
  return `M${x - w} ${y} ${down.join(' ')} L${x + w} ${y + h} ${up.join(' ')}Z`
}
const jellyfish = draw('jellyfish', 'Jellyfish', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 555),
  ...[165, 232, 300, 368, 435].map((x, i) => f(`tentacle ${i + 1}`, i % 2 ? 'orange' : 'purple', ribbon(x, 285, i % 2 ? 235 : 200))),
  f('jellyfish', 'pink', 'M110 300 C110 65 490 65 490 300 C465 335 440 335 414 305 C390 335 362 335 338 305 C314 335 286 335 262 305 C238 335 210 335 186 305 C160 335 135 335 110 300Z'),
  f('first spot', 'purple', disc(200, 195, 28)), f('second spot', 'purple', disc(300, 152, 28)), f('third spot', 'purple', disc(400, 195, 28)),
  smallFish('fish', 'orange', 75, 420, 0.95), smallFish('other fish', 'yellow', 530, 400, 0.95),
  f('seaweed', 'green', weed(545, 585, 0.6)),
], [eyes(45, 232, 13), smile(300, 252, 32), ink(disc(70, 90, 14), 4), ink(disc(100, 55, 9), 4), ink(disc(530, 110, 16), 4), ink(disc(560, 70, 9), 4)])

const SHARK = 'M30 320 C120 215 300 195 430 265 L520 180 C512 250 512 320 550 400 C510 385 465 360 435 332 C320 425 140 420 30 320Z'
const shark = draw('shark', 'Shark', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 520),
  f('top fin', 'gray', 'M225 240 C250 150 310 105 365 100 C335 165 340 215 370 255Z'),
  f('shark', 'gray', SHARK),
  f('tummy', 'sky', 'M10 325 C130 372 320 372 450 310 L450 440 L10 440Z', 'shark'),
  f('side fin', 'gray', 'M225 345 C240 405 285 455 350 465 C332 420 325 380 318 335Z'),
  f('left coral', 'pink', 'M50 575 L50 510 C10 500 15 450 40 455 C50 460 48 480 62 482 L65 440 C70 415 98 415 100 440 L98 490 C115 485 112 460 125 455 C150 455 148 505 98 520 L95 575Z'),
  f('right coral', 'pink', shift('M50 575 L50 510 C10 500 15 450 40 455 C50 460 48 480 62 482 L65 440 C70 415 98 415 100 440 L98 490 C115 485 112 460 125 455 C150 455 148 505 98 520 L95 575Z', 420, 0)),
  f('seaweed', 'green', weed(395, 575, 0.65)),
  smallFish('fish', 'orange', 110, 110), smallFish('other fish', 'yellow', 510, 90, 0.9),
], [solid(disc(130, 290, 11)), ink('M60 345 C90 362 130 365 165 352', 6), paper('M85 354 L98 378 L112 361Z'), paper('M118 362 L132 383 L146 357Z'),
  ink('M205 270 C195 290 195 305 205 322 M228 268 C218 290 218 308 228 325', 5), ink(disc(230, 60, 10), 4), ink(disc(255, 35, 7), 4)])

const seahorse = draw('seahorse', 'Seahorse', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 530),
  f('left seaweed', 'green', weed(85, 575, 1.25)), f('right seaweed', 'green', weed(530, 575, 0.95)),
  f('crest', 'pink', 'M290 95 L285 30 L325 60 L350 15 L375 62 L420 45 L415 95 L460 110 L425 150Z'),
  f('back fin', 'pink', 'M425 270 C490 225 540 285 515 350 C485 365 445 355 425 335Z'),
  f('seahorse', 'orange', 'M300 85 C385 70 440 130 420 200 C410 240 450 290 435 360 C425 430 355 455 345 505 C342 540 380 535 375 505 C405 510 405 575 350 578 C285 578 278 510 298 460 C318 415 325 390 295 350 C262 310 268 265 292 235 L190 240 C172 238 172 198 190 195 L250 178 C240 130 258 92 300 85Z'),
  f('tummy', 'yellow', 'M240 240 L345 235 C355 300 400 350 330 455 L240 455Z', 'seahorse'),
  f('seashell', 'purple', 'M430 590 C415 545 455 515 480 530 C505 515 545 545 530 590Z'),
  smallFish('fish', 'red', 170, 110, 0.9),
], [solid(disc(335, 145, 14)), ink('M300 290 L352 280 M300 325 L372 318 M325 375 L375 375 M318 415 L355 420', 5), ink(disc(210, 330, 12), 4), ink(disc(185, 295, 8), 4), ink(disc(215, 400, 9), 4)])

const seashell = draw('seashell', 'Seashell', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 440),
  ...[-152, -28, -121, -59, -90].map((a, i) => f(`${['far left', 'far right', 'left', 'right', 'middle'][i]} part`,
    (['pink', 'pink', 'orange', 'orange', 'pink'] as const)[i], petal(300, 520, a, 0, i < 2 ? 290 : 400, 118))),
  f('pearl', 'gray', disc(300, 515, 40)),
  f('starfish', 'red', star(85, 525, 56)), f('small shell', 'purple', 'M470 575 C455 530 495 500 520 515 C545 500 585 530 570 575Z'),
  smallFish('fish', 'orange', 85, 80),
], [ink('M300 460 L300 150 M250 455 L170 215 M350 455 L430 215', 5), ink(disc(520, 80, 14), 4), ink(disc(550, 45, 9), 4), ink('M520 520 L520 572', 4)])

export const SEA: Picture[] = [
  fish, penguin, whale, octopus, crab, jellyfish, shark, seahorse, seashell,
]
