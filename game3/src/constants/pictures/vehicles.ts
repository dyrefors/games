import type { ColorId, Picture } from '../../types/game.ts'
import {
  SHEET, box, circ, cloud, disc, draw, ell, eyes, f, field, floor, ground, ink, mirror, oval, paper,
  picture, poly, sky, smallFish, smile, solid, sparks, star, sun, weed,
} from './shapes.ts'

const ROCKET_BODY = 'M300 45 C405 130 405 330 362 440 L238 440 C195 330 195 130 300 45Z'
const ROCKET_FIN = 'M218 310 C160 340 138 400 145 468 L245 425Z'
const rocket: Picture = {
  id: 'rocket',
  name: 'Rocket',
  palette: ['blue', 'sky', 'red', 'yellow', 'orange', 'purple', 'gray'],
  fields: [
    { id: 'space', label: 'space', color: 'blue', d: SHEET, badge: [95, 270] },
    { id: 'planet', label: 'planet', color: 'purple', d: circ(488, 130, 74), badge: [488, 98] },
    { id: 'ring', label: 'planet ring', color: 'orange', d: 'M418 152 C390 172 382 196 402 202 C450 216 572 168 590 122 C596 102 575 102 558 108 C545 140 470 172 418 152Z', badge: [492, 176] },
    { id: 'moon', label: 'moon', color: 'gray', d: 'M0 520 C150 455 450 455 600 520 L600 600 L0 600Z', badge: [110, 550] },
    { id: 'star-left', label: 'big star', color: 'yellow', d: star(105, 115, 66), badge: [105, 118] },
    { id: 'star-right', label: 'small star', color: 'yellow', d: star(510, 335, 54), badge: [510, 338] },
    { id: 'flame-big', label: 'big flame', color: 'orange', d: 'M235 435 C200 510 265 530 300 592 C335 530 400 510 365 435Z', badge: [300, 545] },
    { id: 'flame-small', label: 'small flame', color: 'yellow', d: 'M262 435 C250 480 285 490 300 518 C315 490 350 480 338 435Z', badge: [300, 468] },
    { id: 'fin-left', label: 'left fin', color: 'red', d: ROCKET_FIN, badge: [188, 392] },
    { id: 'fin-right', label: 'right fin', color: 'red', d: mirror(ROCKET_FIN), badge: [412, 392] },
    { id: 'body', label: 'rocket', color: 'sky', d: ROCKET_BODY, badge: [300, 340] },
    { id: 'nose', label: 'rocket nose', color: 'red', d: 'M170 20 L430 20 L430 150 C350 180 250 180 170 150Z', badge: [300, 125], clipTo: 'body' },
    { id: 'band', label: 'rocket stripe', color: 'purple', d: 'M170 378 C250 398 350 398 430 378 L430 460 L170 460Z', badge: [300, 416], clipTo: 'body' },
    { id: 'window', label: 'window', color: 'yellow', d: circ(300, 245, 48), badge: [300, 245] },
  ],
  details: [
    { d: circ(300, 245, 48), width: 12 },
    { d: ell(200, 545, 24, 9), width: 4 },
    { d: ell(440, 540, 32, 11), width: 4 },
    { d: ell(520, 572, 18, 7), width: 4 },
  ],
}

const ENVELOPE = 'M300 35 C455 35 505 160 475 255 C452 325 385 372 348 415 L252 415 C215 372 148 325 125 255 C95 160 145 35 300 35Z'
const SIDE = 'M80 20 L212 20 C135 130 150 300 258 425 L80 425Z'
const balloon = picture('balloon', 'Balloon', [
  field('sky', 'sky', 'sky', SHEET, [70, 60]),
  field('sun', 'sun', 'yellow', circ(538, 72, 46), [538, 72]),
  field('hill', 'hills', 'green', 'M0 530 C120 450 260 480 330 520 C420 460 520 460 600 500 L600 600 L0 600Z', [130, 550]),
  field('envelope', 'balloon', 'red', ENVELOPE, [203, 215]),
  field('side-left', 'left side', 'blue', SIDE, [143, 215], 'envelope'),
  field('side-right', 'right side', 'blue', mirror(SIDE), [457, 215], 'envelope'),
  field('middle', 'middle stripe', 'yellow', 'M300 20 C378 120 372 320 334 430 L266 430 C228 320 222 120 300 20Z', [300, 215], 'envelope'),
  field('small', 'small balloon', 'purple', 'M510 300 C560 300 580 350 555 385 L530 412 L490 412 L465 385 C440 350 460 300 510 300Z', [510, 350]),
  field('basket', 'basket', 'brown', 'M250 468 L350 468 L340 555 L260 555Z', [300, 516]),
], [
  { d: 'M258 415 L254 468 M300 415 L300 468 M342 415 L346 468', width: 5 },
  { d: box(242, 462, 116, 16, 8), fill: 'paper' },
  { d: 'M496 412 L498 432 M524 412 L522 432', width: 4 },
  { d: box(494, 432, 32, 24), fill: 'paper' },
  { d: cloud(85, 380, 0.75), fill: 'paper' },
])

const MAST_SAIL = 'M316 80 C425 170 470 280 482 375 L316 375Z'
const HULL = 'M100 400 L500 400 C480 485 440 525 390 525 L210 525 C160 525 118 480 100 400Z'
const sailboat = picture('sailboat', 'Sailboat', [
  field('sky', 'sky', 'sky', SHEET, [500, 110]),
  field('sun', 'sun', 'yellow', circ(95, 100, 58), [95, 100]),
  field('sea', 'far sea', 'purple', 'M0 440 C100 415 200 460 300 440 C400 420 500 460 600 435 L600 600 L0 600Z', [55, 468]),
  field('sail-big', 'big sail', 'orange', MAST_SAIL, [385, 335]),
  field('sail-band', 'stripe on the sail', 'yellow', box(300, 215, 220, 62), [360, 246], 'sail-big'),
  field('sail-small', 'small sail', 'green', 'M284 115 L284 375 L128 375 C185 305 245 220 284 115Z', [232, 325]),
  field('flag', 'flag', 'red', 'M300 66 L300 12 L212 38Z', [276, 39]),
  field('hull', 'boat', 'red', HULL, [300, 474]),
  field('hull-band', 'stripe on the boat', 'yellow', box(80, 396, 440, 42), [300, 418], 'hull'),
  field('wave', 'waves', 'blue', 'M0 520 C50 490 110 490 150 518 C200 490 260 490 300 518 C350 490 410 490 450 518 C490 490 550 490 600 520 L600 600 L0 600Z', [300, 562]),
], [
  { d: 'M300 12 L300 400', width: 11 },
  { d: 'M0 520 C50 490 110 490 150 518 C200 490 260 490 300 518 C350 490 410 490 450 518 C490 490 550 490 600 520' },
  { d: 'M455 200 C465 185 480 185 488 200 C496 185 511 185 521 200', width: 5 },
])

const car = picture('car', 'Car', [
  field('sky', 'sky', 'sky', SHEET, [300, 70]),
  field('sun', 'sun', 'yellow', circ(100, 95, 55), [100, 95]),
  field('hill', 'hill', 'green', 'M0 350 C100 230 230 260 320 320 C420 240 520 250 600 310 L600 450 L0 450Z', [505, 275]),
  field('road', 'road', 'gray', box(-10, 435, 620, 180), [300, 555]),
  field('body', 'car', 'red', 'M42 440 L42 352 C42 322 85 310 148 305 L200 212 C210 195 235 190 290 190 L360 190 C402 190 415 212 446 300 C525 305 560 325 560 372 L560 440Z', [300, 380]),
  field('window-back', 'back window', 'sky', 'M192 302 L236 230 C241 222 250 220 288 220 L288 302Z', [252, 270]),
  field('window-front', 'front window', 'sky', 'M314 302 L314 220 L358 220 C382 220 390 238 410 302Z', [352, 270]),
  field('light', 'headlight', 'yellow', 'M508 328 L551 338 C556 350 558 362 557 382 L508 382Z', [534, 358]),
  field('wheel-back', 'back wheel', 'blue', circ(155, 445, 64), [155, 491]),
  field('wheel-front', 'front wheel', 'blue', circ(440, 445, 64), [440, 491]),
  field('hub-back', 'middle of the back wheel', 'yellow', circ(155, 445, 27), [155, 445]),
  field('hub-front', 'middle of the front wheel', 'yellow', circ(440, 445, 27), [440, 445]),
], [
  { d: 'M301 310 L301 425 M322 335 L352 335', width: 5 },
  { d: 'M30 575 L100 575 M170 575 L240 575 M360 575 L430 575 M500 575 L570 575', width: 8 },
  { d: 'M42 400 L22 400 L22 424 L42 424', fill: 'paper' },
])

const train = picture('train', 'Train', [
  field('sky', 'sky', 'sky', SHEET, [60, 70]),
  field('ground', 'grass', 'green', box(-10, 490, 620, 130), [300, 560]),
  field('smoke', 'smoke', 'gray', cloud(455, 100, 1.25), [455, 90]),
  field('cab', 'driver’s cab', 'red', box(80, 175, 155, 240), [156, 362]),
  field('roof', 'roof', 'yellow', box(55, 138, 205, 46, 16), [157, 161]),
  field('window', 'window', 'sky', box(112, 210, 90, 84, 8), [157, 252]),
  field('chimney', 'chimney', 'orange', poly([395, 285], [400, 215], [375, 165], [465, 165], [440, 215], [445, 285]), [420, 205]),
  field('dome', 'dome', 'orange', 'M268 285 C268 205 350 205 350 285Z', [309, 250]),
  field('boiler', 'engine', 'blue', box(235, 272, 245, 143), [358, 342]),
  field('nose', 'nose', 'red', 'M480 268 C545 285 545 400 480 418Z', [502, 343]),
  field('guard', 'rail guard', 'yellow', poly([470, 412], [505, 412], [575, 500], [470, 500]), [502, 470]),
  field('base', 'frame', 'yellow', box(70, 408, 410, 42), [228, 429]),
  field('wheel-1', 'big wheel', 'orange', circ(142, 452, 54), [142, 452]),
  field('wheel-2', 'middle wheel', 'orange', circ(302, 464, 42), [302, 464]),
  field('wheel-3', 'front wheel', 'orange', circ(405, 464, 42), [405, 464]),
], [
  { d: 'M285 272 L285 408 M432 272 L432 408', width: 5 },
  { d: 'M0 508 L600 508', width: 9 },
  { d: 'M40 508 L40 522 M110 508 L110 522 M180 508 L180 522 M390 508 L390 522 M460 508 L460 522 M530 508 L530 522', width: 8 },
])

/** A wheel is a tire with a hub on top */
const wheel = (name: string, x: number, y: number, r: number, tire: ColorId, hub: ColorId) =>
  [f(`${name} wheel`, tire, disc(x, y, r)), f(`middle of the ${name} wheel`, hub, disc(x, y, Math.round(r * 0.45)))]

const bus = draw('bus', 'Bus', [
  sky(), ground('hill', 'green', 330), floor('road', 'gray', 450),
  f('bus', 'yellow', box(40, 150, 520, 310, 34)),
  f('stripe', 'red', box(20, 335, 560, 48), 'bus'),
  f('first window', 'sky', box(70, 195, 88, 100, 10)), f('second window', 'sky', box(175, 195, 88, 100, 10)),
  f('door', 'blue', box(282, 190, 92, 260, 8)),
  f('front window', 'sky', box(395, 195, 140, 100, 10)),
  wheel('back', 160, 465, 60, 'blue', 'orange'), wheel('front', 465, 465, 60, 'blue', 'orange'),
  f('headlight', 'orange', disc(538, 412, 22), 'bus'),
], [ink('M328 190 L328 450', 5), ink('M30 570 L100 570 M190 570 L260 570 M350 570 L420 570 M510 570 L580 570', 8)])

const truck = draw('truck', 'Dump truck', [
  sky(), sun(500, 80), ground('ground', 'green', 480),
  f('dirt', 'brown', 'M55 215 C80 130 150 150 180 100 C220 60 270 120 300 130 C340 150 335 190 345 215Z'),
  f('frame', 'blue', box(70, 385, 480, 46, 6)),
  f('bed', 'orange', 'M30 205 L365 205 L345 390 L85 390Z'),
  f('bed stripe', 'yellow', box(20, 270, 360, 48), 'bed'),
  f('cab', 'red', 'M365 215 L470 215 L520 310 L565 320 L565 430 L365 430Z'),
  f('window', 'sky', 'M390 240 L456 240 L492 312 L390 312Z'),
  f('headlight', 'yellow', box(528, 345, 37, 42, 6)),
  wheel('back', 135, 455, 62, 'blue', 'yellow'), wheel('middle', 275, 455, 62, 'blue', 'yellow'), wheel('front', 460, 455, 62, 'blue', 'yellow'),
], [ink('M385 340 L415 340', 6), solid(disc(150, 130, 5)), solid(disc(230, 150, 5)), solid(disc(290, 175, 5))])

const tractor = draw('tractor', 'Tractor', [
  sky(), sun(75, 75), ground('hill', 'green', 360), floor('field', 'brown', 470),
  f('smoke', 'gray', cloud(470, 85, 0.85)),
  f('exhaust pipe', 'gray', box(430, 150, 34, 130, 8)),
  f('cab', 'red', box(140, 170, 190, 220, 10)), f('window', 'sky', box(170, 200, 130, 110, 8)),
  f('roof', 'yellow', box(115, 128, 240, 48, 16)),
  f('hood', 'red', 'M320 270 L500 270 C530 270 540 290 540 320 L540 420 L320 420Z'),
  f('grille', 'yellow', box(495, 300, 46, 90, 6)),
  wheel('big', 190, 425, 118, 'blue', 'yellow'), wheel('small', 455, 465, 74, 'blue', 'yellow'),
], [ink('M345 310 L465 310 M345 340 L465 340', 6), ink('M10 575 C100 555 200 575 300 560 M330 580 C420 560 500 580 590 565', 6)])

const PLANE = 'M50 300 C52 245 120 230 190 230 L430 230 L510 120 L570 120 L548 270 C560 335 490 365 420 365 L190 365 C110 365 48 350 50 300Z'
const airplane = draw('airplane', 'Airplane', [
  sky(), sun(80, 85, 'orange'), ground('hills', 'green', 520),
  f('far wing', 'red', 'M270 240 L380 240 L345 110 L290 110Z'),
  f('airplane', 'yellow', PLANE),
  f('nose', 'red', box(30, 200, 80, 200), 'airplane'), f('tail', 'red', poly([440, 235], [520, 100], [600, 100], [600, 200], [470, 200]), 'airplane'),
  f('cockpit', 'blue', 'M118 238 L190 238 L190 282 L98 282 C100 262 108 248 118 238Z'),
  f('first window', 'blue', disc(240, 272, 24)), f('second window', 'blue', disc(310, 272, 24)), f('third window', 'blue', disc(380, 272, 24)),
  f('near wing', 'red', 'M240 325 L385 325 L315 505 L235 505Z'),
  f('back wing', 'red', 'M450 300 L580 300 L560 345 L450 345Z'),
], [paper(cloud(470, 440, 0.8)), paper(cloud(110, 460, 0.75)), paper(cloud(220, 60, 0.6))])

const helicopter = draw('helicopter', 'Helicopter', [
  sky(), sun(75, 90), ground('hills', 'green', 510),
  f('tail', 'red', 'M350 270 L540 235 L555 285 L370 380Z'),
  f('tail rotor', 'yellow', disc(545, 245, 48)),
  f('helicopter', 'red', oval(235, 325, 185, 125)),
  f('window', 'blue', 'M20 180 L200 180 L200 335 L20 335Z', 'helicopter'),
  f('door', 'orange', box(232, 250, 94, 150, 12)), f('door window', 'blue', box(250, 268, 58, 56, 8)),
  f('mast', 'gray', box(215, 145, 44, 62)), f('rotor', 'yellow', box(25, 108, 425, 42, 20)),
  f('skid', 'gray', box(70, 490, 340, 36, 18)),
], [ink('M160 442 L150 490 M310 442 L322 490', 10), solid(disc(545, 245, 9)), ink('M545 205 L545 285 M505 245 L585 245', 5), paper(cloud(500, 90, 0.7)), ink('M245 365 L270 365', 6)])

const firetruck = draw('fire-truck', 'Fire truck', [
  sky(), ground('hill', 'green', 350), floor('road', 'gray', 455),
  f('ladder', 'yellow', 'M55 190 L395 95 L410 148 L70 243Z'),
  f('body', 'red', box(35, 235, 350, 215, 10)),
  f('cab', 'red', 'M385 170 L500 170 C530 170 545 240 560 310 L560 450 L385 450Z'),
  f('stripe', 'yellow', box(35, 355, 525, 42)),
  f('window', 'sky', 'M412 200 L492 200 C508 220 518 262 525 300 L412 300Z'),
  f('blue light', 'blue', 'M425 170 C425 118 485 118 485 170Z'),
  f('first door', 'gray', box(62, 260, 90, 76, 6)), f('hose', 'orange', disc(218, 298, 42)), f('second door', 'gray', box(284, 260, 80, 76, 6)),
  wheel('back', 140, 455, 62, 'blue', 'orange'), wheel('front', 460, 455, 62, 'blue', 'orange'),
], [ink('M115 173 L130 226 M175 156 L190 210 M235 140 L250 193 M295 123 L310 176 M350 108 L365 161', 6), ink(disc(218, 298, 16), 5), ink('M95 298 L120 298 M312 298 L336 298', 6), ink('M30 575 L100 575 M190 575 L260 575 M350 575 L420 575 M510 575 L580 575', 8)])

const scooter = draw('scooter', 'Scooter', [
  sky(), sun(80, 85), ground('hill', 'green', 380), floor('road', 'gray', 480),
  f('box', 'blue', box(38, 235, 112, 118, 12)),
  f('seat', 'brown', 'M120 325 C130 280 290 275 320 318 L312 352 L125 352Z'),
  f('front', 'pink', 'M420 190 L470 178 L530 420 L500 460 L450 440Z'),
  f('scooter', 'pink', 'M60 450 C55 370 100 340 150 340 L290 340 C325 345 325 410 350 415 L450 415 L470 458 L300 470 L60 470Z'),
  f('side panel', 'yellow', oval(190, 410, 85, 42)),
  f('headlight', 'yellow', disc(470, 215, 38)),
  wheel('back', 150, 485, 65, 'blue', 'yellow'), wheel('front', 510, 485, 65, 'blue', 'yellow'),
], [ink('M438 185 L405 140 L365 148', 12), ink('M455 180 L450 130', 6), paper(disc(446, 112, 22)), ink('M38 275 L150 275', 5), ink('M30 580 L110 580 M250 580 L340 580 M480 580 L570 580', 8)])

const submarine = draw('submarine', 'Submarine', [
  f('sea', 'blue', SHEET), ground('sand', 'yellow', 530),
  f('periscope', 'red', 'M268 175 L268 60 L370 60 L370 108 L312 108 L312 175Z'),
  f('tower', 'orange', box(210, 150, 160, 100, 18)),
  f('tail fin', 'orange', 'M455 270 L545 195 L545 430 L455 360Z'),
  f('propeller', 'red', oval(562, 312, 24, 85)),
  f('submarine', 'yellow', box(50, 220, 450, 195, 97)),
  f('first window', 'sky', disc(150, 305, 42)), f('second window', 'sky', disc(270, 305, 42)), f('third window', 'sky', disc(390, 305, 42)),
  f('left seaweed', 'green', weed(70, 580, 0.55)), f('right seaweed', 'green', weed(500, 580, 0.5)),
  smallFish('fish', 'pink', 110, 110), smallFish('other fish', 'pink', 290, 480, 0.9),
], [ink('M90 372 L460 372', 5), ink(disc(470, 120, 14), 4), ink(disc(500, 80, 10), 4), ink(disc(475, 50, 7), 4), eyes(12, 302, 6, 270), smile(270, 318, 14)])

const digger = draw('digger', 'Digger', [
  sky(), sun(75, 75), ground('ground', 'green', 500),
  f('dirt', 'brown', 'M400 575 C420 520 455 530 475 490 C510 460 545 500 560 530 C590 545 600 570 600 575Z'),
  f('lower arm', 'orange', poly([442, 138], [500, 118], [560, 330], [508, 348])),
  f('upper arm', 'yellow', poly([225, 330], [420, 85], [490, 130], [310, 385])),
  f('bucket', 'gray', 'M470 340 L580 318 C600 385 560 440 505 440 C475 440 460 410 470 340Z'),
  f('engine', 'yellow', box(35, 320, 150, 118, 16)),
  f('cab', 'yellow', box(150, 235, 165, 203, 14)), f('window', 'blue', box(176, 260, 112, 92, 8)),
  f('stripe', 'orange', box(35, 385, 280, 53, 8)),
  f('track', 'gray', box(25, 435, 320, 108, 54)),
  f('first wheel', 'orange', disc(82, 489, 34)), f('second wheel', 'orange', disc(185, 489, 34)), f('third wheel', 'orange', disc(288, 489, 34)),
], [solid(disc(462, 130, 11)), solid(disc(530, 330, 10)), ink('M60 345 L120 345 M60 365 L120 365', 6), ink('M480 415 L470 445 M510 440 L505 465 M540 432 L548 455', 7)])

const ufo = draw('ufo', 'Flying saucer', [
  sky('blue'), ground('planet', 'purple', 540),
  f('light beam', 'yellow', poly([215, 330], [385, 330], [480, 575], [120, 575])),
  f('dome', 'sky', 'M175 235 C175 50 425 50 425 235Z'),
  f('alien', 'green', 'M300 105 C365 105 370 170 345 200 C335 215 335 225 335 240 L265 240 C265 225 265 215 255 200 C230 170 235 105 300 105Z'),
  f('bottom', 'gray', 'M190 310 L410 310 L370 370 L230 370Z'),
  f('saucer', 'red', oval(300, 275, 255, 68)),
  f('first light', 'yellow', disc(120, 275, 26)), f('second light', 'yellow', disc(210, 298, 26)), f('third light', 'yellow', disc(300, 306, 26)), f('fourth light', 'yellow', disc(390, 298, 26)), f('fifth light', 'yellow', disc(480, 275, 26)),
  f('planet with a ring', 'red', disc(505, 100, 46)), f('star', 'yellow', star(85, 110, 50)),
], [eyes(24, 158, 11), smile(300, 188, 14), ink('M440 125 C470 150 560 100 572 70', 8), sparks([200, 40], [60, 420], [540, 420], [545, 200])])

export const VEHICLES: Picture[] = [
  rocket, balloon, sailboat, car, train, bus, truck, tractor, airplane, helicopter, firetruck, scooter, submarine, digger, ufo,
]
