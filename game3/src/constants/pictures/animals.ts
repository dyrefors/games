import type { Picture } from '../../types/game.ts'
import {
  SHEET, bigEyes, box, circ, disc, draw, drip, ell, eyes, f, field, floor, flower, ground, ink, mirror,
  oval, pair, paper, picture, poly, rot, sky, smile, solid, star, sun, wall,
} from './shapes.ts'

const ELEPHANT = 'M130 510 L130 310 C130 200 250 170 340 180 C430 190 462 260 462 330 L462 510 L374 510 L374 430 L222 430 L222 510Z'
const elephant = picture('elephant', 'Elephant', [
  field('sky', 'sky', 'sky', SHEET, [220, 70]),
  field('sun', 'sun', 'yellow', circ(85, 90, 55), [85, 90]),
  field('grass', 'grass', 'green', 'M0 450 C150 425 450 425 600 450 L600 600 L0 600Z', [300, 555]),
  field('body', 'body', 'gray', ELEPHANT, [335, 390]),
  field('blanket', 'blanket', 'red', box(165, 150, 125, 200), [212, 270], 'body'),
  field('blanket-edge', 'edge of the blanket', 'yellow', box(155, 330, 145, 42), [228, 351], 'body'),
  field('trunk', 'trunk', 'gray', 'M492 210 C575 250 575 380 552 450 C542 485 496 478 500 442 C508 385 500 335 440 310Z', [534, 370]),
  field('head', 'head', 'gray', circ(432, 235, 92), [462, 278]),
  field('ear', 'ear', 'pink', 'M410 165 C325 135 280 225 318 305 C345 352 412 330 420 270Z', [360, 240]),
  field('hat', 'party hat', 'blue', 'M395 158 L452 28 L492 170 C460 150 425 148 395 158Z', [450, 115]),
  field('ball', 'ball', 'blue', circ(68, 520, 48), [68, 520]),
], [
  { d: circ(474, 214, 9), fill: 'ink' },
  { d: circ(452, 28, 13), fill: 'paper' },
  { d: 'M130 320 C100 340 95 375 105 400 M105 400 L95 420 M105 400 L116 418' },
  { d: 'M150 510 C152 492 170 492 172 510 M180 510 C182 492 200 492 202 510 M392 510 C394 492 412 492 414 510 M422 510 C424 492 442 492 444 510', width: 5 },
  { d: 'M522 300 L556 290 M524 325 L562 318', width: 4 },
])

const SHELL = 'M112 405 C112 165 465 165 465 405Z'
const turtle = picture('turtle', 'Turtle', [
  field('sky', 'sky', 'sky', SHEET, [300, 70]),
  field('sun', 'sun', 'yellow', circ(100, 100, 58), [100, 100]),
  field('sea', 'sea', 'blue', box(-10, 285, 620, 130), [50, 340]),
  field('sand', 'sand', 'yellow', 'M0 410 C200 385 400 385 600 410 L600 600 L0 600Z', [280, 555]),
  field('tail', 'tail', 'green', 'M125 395 L42 442 L135 450Z', [76, 434]),
  field('leg-back', 'back leg', 'green', 'M150 400 L235 400 L240 495 C215 508 170 508 145 495Z', [193, 474]),
  field('leg-front', 'front leg', 'green', 'M345 400 L430 400 L435 495 C410 508 365 508 340 495Z', [388, 474]),
  field('head', 'head', 'green', 'M430 430 C455 370 440 320 455 270 C475 210 575 215 578 285 C580 345 520 345 512 385 C508 415 490 435 470 440Z', [488, 345]),
  field('shell', 'shell', 'brown', SHELL, [226, 372]),
  field('patch-left', 'left patch', 'orange', circ(180, 318, 32), [180, 318], 'shell'),
  field('patch-middle', 'middle patch', 'red', poly([246, 248], [330, 248], [360, 310], [288, 358], [216, 310]), [288, 300]),
  field('patch-right', 'right patch', 'orange', circ(396, 318, 32), [396, 318], 'shell'),
  field('rim', 'edge of the shell', 'orange', box(92, 392, 395, 44, 22), [288, 414]),
  field('starfish', 'starfish', 'red', star(520, 520, 54), [520, 522]),
], [
  { d: circ(528, 268, 9), fill: 'ink' },
  { d: 'M520 310 C540 316 556 308 564 296', width: 5 },
  { d: 'M20 380 C35 370 45 370 60 380 M545 330 C560 320 575 320 590 330', width: 5 },
  { d: 'M65 540 L85 540 M130 570 L150 570 M410 560 L430 560', width: 5 },
])

const EAR = 'M188 180 L170 26 L292 100Z'
const EAR_IN = 'M196 135 L189 62 L248 98Z'
const cat = picture('cat', 'Cat', [
  field('wall', 'wall', 'sky', SHEET, [70, 80]),
  field('rug', 'rug', 'purple', ell(300, 535, 282, 56), [300, 568]),
  field('tail', 'tail', 'orange', 'M400 515 C530 515 575 400 520 315 C500 288 458 305 474 342 C500 400 465 440 390 440Z', [508, 400]),
  field('body', 'body', 'orange', 'M300 290 C400 290 432 420 428 540 L172 540 C168 420 200 290 300 290Z', [205, 480]),
  field('tummy', 'tummy', 'yellow', ell(300, 455, 62, 74), [300, 460]),
  field('ear-left', 'left ear', 'orange', EAR, [257, 89]),
  field('ear-right', 'right ear', 'orange', mirror(EAR), [343, 89]),
  field('ear-in-left', 'inside of the left ear', 'pink', EAR_IN, [207, 92]),
  field('ear-in-right', 'inside of the right ear', 'pink', mirror(EAR_IN), [393, 92]),
  field('head', 'head', 'orange', ell(300, 198, 128, 104), [300, 145]),
  field('muzzle', 'muzzle', 'yellow', ell(300, 243, 56, 38), [300, 252]),
  field('collar', 'collar', 'red', 'M208 280 C260 312 340 312 392 280 L398 314 C340 348 260 348 202 314Z', [245, 316]),
  field('bell', 'bell', 'yellow', circ(300, 342, 27), [300, 342]),
  field('yarn', 'ball of yarn', 'pink', circ(88, 480, 54), [88, 480]),
], [
  { d: circ(248, 190, 12), fill: 'ink' },
  { d: circ(352, 190, 12), fill: 'ink' },
  { d: 'M288 212 L312 212 L300 224Z', fill: 'ink' },
  { d: 'M218 232 L150 222 M218 248 L152 256 M382 232 L450 222 M382 248 L448 256', width: 4 },
  { d: 'M45 455 C70 440 105 440 130 455 M45 510 C70 525 105 525 130 510 M128 510 C170 540 140 575 200 580', width: 4 },
  { d: 'M255 540 L255 510 M345 540 L345 510', width: 6 },
])

const dog = draw('dog', 'Dog', [
  sky(), ground('grass', 'green', 470),
  f('tail', 'orange', 'M400 500 C470 480 500 420 480 370 C530 375 560 480 430 545Z'),
  f('body', 'orange', 'M300 290 C390 290 420 420 420 548 L180 548 C180 420 210 290 300 290Z'),
  f('chest', 'yellow', oval(300, 450, 60, 82)),
  pair('paw', 'orange', oval(225, 550, 56, 28)),
  f('head', 'orange', 'M300 80 C390 80 415 150 410 220 C405 295 360 325 300 325 C240 325 195 295 190 220 C185 150 210 80 300 80Z'),
  f('spot', 'brown', disc(362, 172, 58), 'head'),
  pair('ear', 'brown', 'M225 98 C150 70 100 150 112 255 C118 310 168 308 184 260 C195 215 200 180 238 135Z'),
  f('muzzle', 'yellow', oval(300, 258, 66, 50)),
  f('collar', 'red', 'M212 300 C260 332 340 332 388 300 L396 338 C340 372 260 372 204 338Z'),
  f('tag', 'yellow', disc(300, 372, 28)),
  f('bone', 'gray', 'M60 480 C30 470 40 435 68 445 C80 420 112 435 98 462 L135 510 C165 500 175 535 148 540 C145 570 108 565 112 535 L75 488Z'),
], [eyes(48, 182, 12), solid(oval(300, 232, 20, 14)), ink('M300 246 L300 266 M268 266 C272 284 296 284 300 266 C304 284 328 284 332 266', 5)])

const rabbit = draw('rabbit', 'Rabbit', [
  sky(), sun(80, 85), ground('grass', 'green', 470),
  pair('ear', 'gray', 'M250 200 C205 130 190 25 235 15 C290 8 302 110 295 190Z'),
  pair('inside of the ear', 'pink', 'M258 165 C230 115 222 50 243 45 C268 42 278 110 276 162Z'),
  f('body', 'gray', oval(300, 450, 118, 112)), f('tummy', 'pink', oval(300, 465, 66, 74)),
  pair('foot', 'gray', oval(222, 555, 60, 28)),
  f('head', 'gray', oval(300, 245, 114, 94)),
  f('carrot', 'orange', 'M428 400 C470 378 512 415 490 450 L385 560 C375 565 368 558 372 548Z'),
  f('carrot leaves', 'green', 'M460 398 C440 350 455 318 472 322 C482 335 485 345 488 355 C510 325 540 335 535 355 C530 385 505 415 490 425Z'),
  f('flower', 'yellow', flower(85, 520, 46)),
], [eyes(44, 232, 12), solid('M286 258 L314 258 L300 274Z'), paper(box(284, 290, 32, 28, 4)), ink('M300 274 L300 290 M300 290 L300 318 M270 284 C280 296 292 294 300 286 C308 294 320 296 330 284', 5),
  ink('M205 255 L150 248 M207 275 L155 285 M395 255 L450 248 M393 275 L445 285', 4)])

const pig = draw('pig', 'Pig', [
  sky(), sun(520, 80), ground('grass', 'green', 420),
  f('mud', 'brown', oval(300, 545, 275, 50)),
  pair('boot', 'blue', box(180, 480, 84, 84, 14)),
  f('body', 'pink', oval(300, 400, 165, 110)),
  pair('ear', 'pink', 'M210 165 C170 105 178 60 200 55 C245 70 275 95 282 130Z'),
  f('head', 'pink', disc(300, 235, 122)),
  f('snout', 'peach', oval(300, 268, 62, 44)),
  f('scarf', 'blue', 'M195 325 C250 372 350 372 405 325 L420 362 C355 412 245 412 180 362Z'),
], [eyes(52, 205, 11), solid(oval(278, 268, 8, 13)), solid(oval(322, 268, 8, 13)), smile(300, 322, 26), ink('M462 380 C500 360 500 400 480 395 C465 385 500 345 520 372', 7)])

const cow = draw('cow', 'Cow', [
  sky(), sun(75, 75), ground('grass', 'green', 400),
  f('body', 'brown', 'M300 395 C450 395 505 500 515 610 L85 610 C95 500 150 395 300 395Z'),
  pair('horn', 'yellow', 'M225 130 C165 122 140 70 158 30 C188 72 225 78 262 92Z'),
  pair('ear', 'brown', 'M205 165 C140 135 85 155 68 192 C115 232 175 228 208 212Z'),
  f('head', 'brown', 'M300 85 C390 85 412 165 402 250 L382 385 L218 385 L198 250 C188 165 210 85 300 85Z'),
  f('spot', 'orange', disc(372, 170, 68), 'head'),
  f('muzzle', 'pink', oval(300, 370, 128, 76)),
  f('collar', 'red', 'M170 468 C250 508 350 508 430 468 L440 508 C350 548 250 548 160 508Z'),
  f('bell', 'yellow', 'M300 505 C335 505 340 540 350 580 L250 580 C260 540 265 505 300 505Z'),
], [eyes(48, 220, 14), solid(oval(258, 352, 12, 16)), solid(oval(342, 352, 12, 16)), smile(300, 398, 44), ink('M272 100 C280 125 290 125 298 105 C306 125 318 125 326 100', 5), ink('M240 580 L360 580')])

const lion = draw('lion', 'Lion', [
  sky(), ground('grass', 'green', 440),
  f('mane', 'brown', flower(300, 320, 245, 13)),
  pair('ear', 'orange', disc(190, 200, 48)),
  f('face', 'orange', disc(300, 325, 145)),
  f('muzzle', 'yellow', oval(300, 392, 76, 56)), f('nose', 'pink', 'M262 338 L338 338 C338 362 315 378 300 380 C285 378 262 362 262 338Z'),
  f('crown', 'yellow', poly([205, 130], [190, 30], [250, 78], [300, 15], [350, 78], [410, 30], [395, 130])),
  f('left jewel', 'red', disc(248, 104, 21)), f('right jewel', 'red', disc(352, 104, 21)),
  f('flower', 'pink', flower(65, 530, 46)),
], [eyes(55, 290, 13), ink('M300 380 L300 400 M262 400 C268 424 296 424 300 400 C304 424 332 424 338 400', 6),
  ink('M225 390 L165 380 M225 408 L168 416 M375 390 L435 380 M375 408 L432 416', 4)])

const bear = draw('bear', 'Honey bear', [
  sky(), sun(80, 80), ground('grass', 'green', 470),
  f('body', 'brown', oval(300, 430, 160, 140)),
  pair('ear', 'brown', disc(205, 95, 48)), pair('inside of the ear', 'peach', disc(205, 95, 23)),
  f('head', 'brown', disc(300, 190, 120)), f('muzzle', 'peach', oval(300, 232, 62, 46)),
  pair('foot', 'brown', disc(185, 550, 46)),
  f('honey pot', 'yellow', 'M232 395 L368 395 C412 440 402 545 352 552 L248 552 C198 545 188 440 232 395Z'),
  f('honey', 'orange', drip(222, 368, 156, 60, 3)),
  pair('arm', 'brown', 'M165 355 C110 400 120 470 175 485 C205 492 228 480 225 458 C222 440 195 440 190 425 C188 410 200 395 210 385Z'),
], [eyes(42, 172, 11), solid(oval(300, 212, 20, 14)), ink('M300 226 L300 244', 5), smile(300, 244, 26),
  paper(oval(500, 180, 18, 13)), solid(oval(520, 200, 24, 16)), ink('M460 230 C475 245 490 235 495 220', 4)])

const panda = draw('panda', 'Panda', [
  wall('yellow'), pair('bamboo', 'green', box(28, -10, 56, 620)),
  f('body', 'gray', oval(300, 450, 150, 128)),
  pair('ear', 'blue', disc(188, 105, 54)),
  pair('arm', 'blue', 'M185 360 C130 390 120 470 165 495 C210 505 225 450 235 385Z'),
  pair('foot', 'blue', disc(205, 555, 48)),
  f('head', 'gray', disc(300, 215, 145)),
  pair('eye spot', 'blue', rot(oval(238, 205, 36, 50), 25, 238, 205)),
  f('bow tie', 'red', 'M300 372 L232 332 L232 418 L300 382 L368 418 L368 332Z'),
], [paper(disc(250, 200, 13)), paper(disc(350, 200, 13)), solid(oval(300, 262, 20, 13)), ink('M300 275 L300 288', 5), smile(300, 288, 26),
  ink('M28 140 L84 140 M28 300 L84 300 M28 460 L84 460 M516 140 L572 140 M516 300 L572 300 M516 460 L572 460', 6)])

const monkey = draw('monkey', 'Monkey', [
  sky(), pair('leaves', 'green', 'M-10 -10 L215 -10 C215 60 170 60 165 95 C120 95 120 145 80 140 C60 185 20 170 -10 190Z'),
  f('branch', 'orange', box(-10, 535, 620, 50)),
  f('tail', 'brown', 'M385 520 C480 530 560 440 520 360 C490 310 420 335 430 385 C445 420 485 405 480 385 C500 440 440 475 385 465Z'),
  f('body', 'brown', oval(300, 450, 112, 112)), f('tummy', 'peach', oval(300, 465, 64, 74)),
  pair('ear', 'brown', disc(165, 225, 54)), pair('inside of the ear', 'peach', disc(162, 225, 28)),
  f('head', 'brown', disc(300, 215, 130)),
  f('face', 'peach', 'M300 175 C330 120 408 150 402 215 C402 235 392 250 382 260 C395 325 345 338 300 338 C255 338 205 325 218 260 C208 250 198 235 198 215 C192 150 270 120 300 175Z'),
  f('banana', 'yellow', 'M75 365 C85 465 160 510 240 492 C252 480 245 468 232 465 C180 465 140 425 118 355 C105 345 82 348 75 365Z'),
  pair('foot', 'brown', oval(238, 556, 48, 24)),
], [eyes(48, 212, 13), solid(oval(290, 252, 5, 6)), solid(oval(310, 252, 5, 6)), smile(300, 275, 48)])

const giraffe = draw('giraffe', 'Giraffe', [
  sky(), sun(80, 85), ground('grass', 'green', 500),
  f('neck', 'orange', 'M215 610 L250 260 L350 260 L385 610Z'),
  f('first spot', 'brown', poly([262, 400], [310, 388], [322, 432], [285, 450]), 'neck'),
  f('second spot', 'brown', poly([318, 462], [380, 450], [385, 510], [330, 520]), 'neck'),
  f('third spot', 'brown', poly([220, 482], [285, 478], [300, 535], [225, 552]), 'neck'),
  f('scarf', 'red', box(228, 330, 144, 44, 20)),
  pair('horn', 'brown', 'M252 110 L248 62 C228 45 240 15 265 18 C290 18 295 48 278 62 L282 110Z'),
  pair('ear', 'orange', 'M225 150 C180 105 125 108 100 130 C125 178 185 195 228 190Z'),
  f('head', 'orange', 'M300 85 C378 85 395 150 378 215 C365 285 350 325 300 325 C250 325 235 285 222 215 C205 150 222 85 300 85Z'),
  f('muzzle', 'yellow', oval(300, 288, 72, 50)),
  pair('bush', 'green', 'M-10 610 L-10 470 C30 440 70 460 80 490 C130 480 155 520 140 550 C170 565 170 590 160 610Z'),
], [eyes(45, 175, 13), solid(oval(278, 276, 7, 10)), solid(oval(322, 276, 7, 10)), smile(300, 302, 28)])

const TAIL = 'M395 520 C520 545 580 420 525 310 C500 280 465 295 470 330 C480 400 430 430 375 440Z'
const fox = draw('fox', 'Fox', [
  sky(), ground('grass', 'green', 470),
  f('tail', 'orange', TAIL), f('tip of the tail', 'peach', disc(500, 285, 82), 'tail'),
  f('body', 'orange', 'M300 300 C385 300 412 430 412 550 L188 550 C188 430 215 300 300 300Z'),
  f('chest', 'peach', 'M300 320 C365 330 360 420 300 480 C240 420 235 330 300 320Z'),
  pair('foot', 'brown', oval(238, 552, 52, 26)),
  f('head', 'orange', 'M300 345 C250 345 140 270 132 195 L142 45 L240 118 C280 105 320 105 360 118 L458 45 L468 195 C460 270 350 345 300 345Z'),
  pair('cheek', 'peach', 'M100 195 C190 190 270 240 300 350 L100 350Z', 'head'),
  pair('inside of the ear', 'brown', poly([162, 88], [215, 130], [158, 168])),
  f('mushroom stem', 'peach', box(62, 490, 42, 64, 8)), f('mushroom', 'red', 'M20 505 C20 415 146 415 146 505Z'),
], [eyes(58, 205, 13), solid(oval(300, 328, 22, 16))])

const mouse = draw('mouse', 'Mouse', [
  wall('purple'), floor('floor', 'sky', 470),
  f('body', 'gray', oval(270, 440, 112, 112)), f('tummy', 'peach', oval(270, 460, 62, 74)),
  f('left ear', 'gray', disc(155, 145, 82)), f('right ear', 'gray', disc(385, 145, 82)),
  f('inside of the left ear', 'pink', disc(155, 145, 48)), f('inside of the right ear', 'pink', disc(385, 145, 48)),
  f('head', 'gray', 'M270 125 C365 125 390 210 360 265 C340 310 300 335 270 335 C240 335 200 310 180 265 C150 210 175 125 270 125Z'),
  f('nose', 'pink', disc(270, 312, 24)),
  f('cheese', 'yellow', 'M345 575 L345 480 L570 400 L570 575Z'),
  f('small hole', 'orange', disc(425, 525, 26)), f('big hole', 'orange', disc(515, 495, 32)),
  f('left foot', 'pink', oval(205, 553, 50, 24)), f('right foot', 'pink', oval(320, 553, 50, 24)),
], [eyes(42, 225, 13, 270), ink('M225 305 L160 295 M226 318 L165 330 M315 305 L380 295 M314 318 L375 330', 4), ink('M160 470 C80 480 60 430 90 400 C110 380 60 340 40 370', 9)])

const frog = draw('frog', 'Frog', [
  sky('pink'), floor('pond', 'blue', 330),
  f('lily pad', 'green', oval(300, 520, 265, 62)),
  f('body', 'green', oval(300, 400, 145, 120)), f('tummy', 'yellow', oval(300, 420, 92, 88)),
  pair('leg', 'green', 'M200 400 C115 365 70 470 105 525 L240 540 C262 490 245 420 200 400Z'),
  pair('eye', 'green', disc(208, 148, 58)),
  f('head', 'green', oval(300, 245, 170, 100)),
  f('crown', 'yellow', poly([250, 155], [238, 75], [275, 110], [300, 60], [325, 110], [362, 75], [350, 155])),
  f('flower', 'red', flower(500, 500, 56)), f('middle of the flower', 'yellow', disc(500, 500, 24)),
  f('cattail', 'brown', box(40, 120, 46, 130, 22)),
], [bigEyes(92, 146, 30), smile(300, 258, 90), solid(oval(285, 228, 5, 6)), solid(oval(315, 228, 5, 6)), ink('M63 250 L63 480 M100 480 C98 400 110 330 130 290', 8),
  ink('M120 560 C130 550 145 550 155 560 M480 400 C495 390 510 390 525 400', 5)])

const sheep = draw('sheep', 'Sheep', [
  sky(), sun(80, 80), ground('grass', 'green', 430),
  pair('leg', 'brown', box(215, 450, 46, 108, 10)),
  f('wool', 'gray', flower(300, 335, 200, 11)),
  pair('ear', 'peach', 'M225 235 C180 205 130 215 112 245 C145 285 195 285 228 270Z'),
  f('face', 'peach', 'M300 165 C370 165 385 230 375 285 C365 345 340 375 300 375 C260 375 235 345 225 285 C215 230 230 165 300 165Z'),
  f('curls', 'gray', flower(300, 160, 82, 7)),
  f('bow', 'red', 'M300 395 L240 362 L240 432 L300 405 L360 432 L360 362Z'), f('bell', 'yellow', disc(300, 418, 27)),
  f('flower', 'red', flower(75, 520, 44)), f('other flower', 'red', flower(530, 535, 44)),
], [eyes(36, 262, 11), solid('M288 310 L312 310 L300 324Z'), ink('M300 324 L300 334', 5), smile(300, 334, 22)])

const koala = draw('koala', 'Koala', [
  wall('yellow'), f('tree', 'brown', box(385, -10, 110, 620)),
  f('branch', 'brown', box(-10, 520, 400, 54)),
  f('body', 'gray', oval(270, 430, 122, 116)), f('tummy', 'peach', oval(255, 445, 66, 76)),
  f('left ear', 'gray', flower(125, 160, 82, 8)), f('right ear', 'gray', flower(415, 160, 82, 8)),
  f('inside of the left ear', 'pink', disc(125, 160, 40)), f('inside of the right ear', 'pink', disc(415, 160, 40)),
  f('head', 'gray', disc(270, 220, 132)), f('nose', 'purple', oval(270, 242, 34, 50)),
  f('arm', 'gray', 'M330 370 C390 350 480 350 505 385 C515 415 490 425 465 420 C420 415 380 425 345 440Z'),
  f('left foot', 'gray', oval(200, 545, 52, 28)), f('right foot', 'gray', oval(330, 545, 52, 28)),
  f('upper leaf', 'green', 'M495 90 C510 30 560 20 610 40 C600 100 550 120 495 90Z'), f('lower leaf', 'green', 'M495 260 C520 200 570 200 610 220 C600 280 540 300 495 260Z'),
], [eyes(62, 200, 12, 270), smile(270, 308, 26), ink('M420 60 L420 110 M460 220 L460 280 M425 480 L425 540', 5), ink('M500 85 L570 60 M500 255 L575 240', 4)])

const tiger = draw('tiger', 'Tiger', [
  sky(), pair('leaves', 'green', 'M-10 610 L-10 380 C30 400 50 430 55 460 C90 440 130 470 130 510 C180 510 200 560 190 610Z'),
  pair('ear', 'orange', disc(150, 145, 64)), pair('inside of the ear', 'pink', disc(150, 145, 34)),
  f('head', 'orange', oval(300, 300, 205, 185)),
  f('top stripe', 'brown', 'M262 90 L338 90 L300 220Z', 'head'),
  pair('upper stripe', 'brown', 'M60 225 L205 268 L60 300Z', 'head'),
  pair('lower stripe', 'brown', 'M60 335 L200 348 L75 400Z', 'head'),
  f('muzzle', 'yellow', oval(300, 392, 100, 70)), f('nose', 'pink', 'M255 325 L345 325 C342 352 318 370 300 372 C282 370 258 352 255 325Z'),
  f('butterfly', 'purple', 'M300 555 C270 510 225 520 235 555 C225 590 270 600 300 565 C330 600 375 590 365 555 C375 520 330 510 300 555Z'),
], [eyes(72, 270, 16), ink('M300 372 L300 395 M255 395 C262 422 296 422 300 395 C304 422 338 422 345 395', 6),
  ink('M230 385 L160 372 M230 405 L165 415 M370 385 L440 372 M370 405 L435 415', 4), ink('M300 545 L300 575', 8)])

const SPINES = Array.from({ length: 29 }, (_, i) => {
  const a = Math.PI * (0.92 + (i / 28) * 1.16)
  const r = i % 2 ? 158 : 205
  return `${Math.round(280 + Math.cos(a) * r)} ${Math.round(385 + Math.sin(a) * r)}`
})
const hedgehog = draw('hedgehog', 'Hedgehog', [
  sky(), sun(75, 75), ground('grass', 'green', 470),
  f('spines', 'brown', `M${SPINES.join(' L')} C420 540 140 540 ${SPINES[0]}Z`),
  f('left foot', 'peach', oval(205, 520, 44, 26)), f('right foot', 'peach', oval(370, 520, 44, 26)),
  f('face', 'peach', 'M385 300 C450 310 500 380 562 415 C575 435 560 455 540 458 C490 505 400 520 345 500 C300 450 310 330 385 300Z'),
  f('nose', 'red', disc(558, 420, 25)),
  f('ear', 'orange', disc(372, 340, 34)),
  f('apple', 'red', 'M220 175 C190 135 130 150 135 205 C138 255 180 275 220 262 C260 275 302 255 305 205 C310 150 250 135 220 175Z'),
  f('apple leaf', 'green', 'M222 165 C225 120 270 105 300 118 C295 155 260 175 222 165Z'),
  f('mushroom stem', 'yellow', box(55, 495, 42, 66, 8)), f('mushroom', 'orange', 'M12 508 C12 425 140 425 140 508Z'),
], [solid(disc(452, 380, 12)), ink('M480 455 C498 462 515 455 525 440', 6), ink('M150 330 L170 345 M210 300 L222 322 M130 410 L155 415 M200 400 L222 408 M260 350 L275 368 M260 440 L282 440 M180 460 L200 455', 6)])

export const ANIMALS: Picture[] = [
  elephant, turtle, cat, dog, rabbit, pig, cow, lion, bear, panda, monkey, giraffe, fox, mouse, frog, sheep, koala, tiger, hedgehog,
]
