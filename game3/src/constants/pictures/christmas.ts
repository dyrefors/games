import type { Picture } from '../../types/game.ts'
import {
  SHEET, bigEyes, box, circ, disc, draw, eyes, f, field, floor, flower, ground, ink, mirror, oval, pair,
  picture, poly, rot, shift, sky, smile, sparks, star, wall,
} from './shapes.ts'

const SNOW = 'M0 485 C150 445 450 445 600 485 L600 600 L0 600Z'
const BOOT = 'M208 505 L290 505 L290 575 L180 575 C174 545 196 540 208 535Z'
const SLEEVE = 'M215 300 C155 315 120 365 116 405 L182 420 C190 385 210 365 240 350Z'
const santa = picture('santa', 'Santa', [
  field('night', 'sky', 'blue', SHEET, [75, 85]),
  field('snow', 'snow', 'gray', SNOW, [80, 545]),
  field('star', 'star', 'yellow', star(100, 220, 54), [100, 223]),
  field('sack', 'sack', 'brown', 'M400 300 C430 285 440 250 470 235 L520 240 C515 270 575 330 572 430 C570 525 440 540 395 490Z', [522, 400]),
  field('boot-left', 'left boot', 'brown', BOOT, [245, 550]),
  field('boot-right', 'right boot', 'brown', mirror(BOOT), [355, 550]),
  field('coat', 'coat', 'red', 'M300 270 C405 270 440 380 440 510 L160 510 C160 380 195 270 300 270Z', [300, 385]),
  field('belt', 'belt', 'brown', box(140, 425, 320, 42), [226, 446], 'coat'),
  field('buckle', 'buckle', 'yellow', box(265, 414, 70, 64, 8), [300, 446]),
  field('arm-left', 'left arm', 'red', SLEEVE, [168, 360]),
  field('arm-right', 'right arm', 'red', mirror(SLEEVE), [432, 360]),
  field('mitten-left', 'left mitten', 'green', circ(147, 424, 36), [147, 424]),
  field('mitten-right', 'right mitten', 'green', circ(453, 424, 36), [453, 424]),
  field('face', 'face', 'peach', circ(300, 195, 84), [300, 174]),
  field('hat', 'hat', 'red', 'M218 130 C225 40 330 5 405 40 C445 62 455 110 445 145 C425 105 405 92 380 95 L384 130Z', [300, 78]),
], [
  { d: 'M216 180 C190 290 250 345 300 345 C350 345 410 290 384 180 C370 225 340 228 300 226 C260 228 230 225 216 180Z', fill: 'paper' },
  { d: 'M300 236 C280 214 245 224 232 248 C258 262 288 256 300 242 C312 256 342 262 368 248 C355 224 320 214 300 236Z', fill: 'paper' },
  { d: 'M286 276 C294 284 306 284 314 276', width: 5 },
  { d: circ(300, 217, 14), fill: 'paper' },
  { d: circ(258, 186, 6), fill: 'ink' },
  { d: circ(342, 186, 6), fill: 'ink' },
  { d: box(202, 112, 196, 40, 20), fill: 'paper' },
  { d: circ(444, 156, 24), fill: 'paper' },
  { d: box(148, 492, 304, 32, 16), fill: 'paper' },
  { d: 'M452 258 C475 270 500 272 520 262', width: 5 },
])

const tree = picture('christmas-tree', 'Christmas tree', [
  field('night', 'sky', 'blue', SHEET, [75, 85]),
  field('snow', 'snow', 'gray', SNOW, [210, 565]),
  field('trunk', 'trunk', 'brown', box(262, 470, 76, 85), [300, 530]),
  field('tier-low', 'lower branches', 'green', 'M300 260 L478 485 C430 512 390 480 345 500 C315 512 285 512 255 500 C210 480 170 512 122 485Z', [300, 465]),
  field('tier-mid', 'middle branches', 'green', 'M300 165 L436 345 C398 370 365 342 333 360 C312 370 288 370 267 360 C235 342 202 370 164 345Z', [300, 335]),
  field('tier-top', 'top branches', 'green', 'M300 75 L392 212 C362 235 340 210 320 225 C308 232 292 232 280 225 C260 210 238 235 208 212Z', [300, 190]),
  field('star', 'star', 'yellow', star(300, 78, 60), [300, 80]),
  field('ball-1', 'first bauble', 'red', circ(240, 305, 28), [240, 305]),
  field('ball-2', 'second bauble', 'yellow', circ(362, 303, 28), [362, 303]),
  field('ball-3', 'third bauble', 'purple', circ(222, 430, 30), [222, 430]),
  field('ball-4', 'fourth bauble', 'red', circ(376, 430, 30), [376, 430]),
  field('gift-left', 'left present', 'purple', box(40, 460, 120, 105), [70, 535]),
  field('ribbon-left', 'left ribbon', 'yellow', box(98, 460, 32, 105), [114, 490]),
  field('gift-right', 'right present', 'red', box(430, 470, 130, 105), [462, 545]),
  field('ribbon-right', 'right ribbon', 'green', box(490, 470, 32, 105), [506, 500]),
], [
  { d: 'M114 460 C70 405 45 455 114 460 C183 455 158 405 114 460Z' },
  { d: 'M506 470 C462 415 437 465 506 470 C575 465 550 415 506 470Z' },
  { d: 'M150 110 L150 134 M138 122 L162 122 M480 90 L480 114 M468 102 L492 102 M520 250 L520 274 M508 262 L532 262 M80 280 L80 304 M68 292 L92 292', width: 5 },
])

const snowman = picture('snowman', 'Snowman', [
  field('night', 'sky', 'blue', SHEET, [75, 85]),
  field('snow', 'snow', 'gray', SNOW, [80, 550]),
  field('tree-left', 'left tree', 'green', poly([88, 270], [160, 490], [16, 490]), [88, 435]),
  field('tree-right', 'right tree', 'green', poly([512, 250], [588, 490], [436, 490]), [512, 435]),
  field('ball-low', 'big snowball', 'sky', circ(300, 450, 118), [300, 520]),
  field('ball-mid', 'middle snowball', 'sky', circ(300, 295, 86), [262, 310]),
  field('head', 'head', 'sky', circ(300, 170, 68), [262, 190]),
  field('nose', 'carrot nose', 'orange', 'M296 162 L392 184 L296 198 C284 186 284 172 296 162Z', [312, 180]),
  field('hat', 'hat', 'purple', 'M238 108 L246 16 L354 16 L362 108Z', [300, 46]),
  field('hat-band', 'hat band', 'red', 'M241 76 L359 76 L362 112 L238 112Z', [300, 93]),
  field('scarf-end', 'end of the scarf', 'red', 'M322 240 L372 230 L396 340 L344 348Z', [362, 300]),
  field('scarf', 'scarf', 'red', 'M232 212 C270 238 330 238 368 212 L380 246 C330 276 270 276 220 246Z', [290, 248]),
], [
  { d: box(212, 104, 176, 18, 9), fill: 'ink' },
  { d: circ(276, 150, 7), fill: 'ink' },
  { d: circ(326, 150, 7), fill: 'ink' },
  { d: 'M280 208 C292 218 312 218 324 208', width: 5 },
  { d: circ(300, 320, 6), fill: 'ink' },
  { d: circ(300, 355, 6), fill: 'ink' },
  { d: circ(300, 420, 7), fill: 'ink' },
  { d: circ(300, 462, 7), fill: 'ink' },
  { d: 'M220 275 L125 205 M165 234 L128 240 M150 223 L150 190 M380 275 L468 205 M434 232 L470 238 M446 222 L444 190', width: 9 },
  { d: 'M150 100 L150 124 M138 112 L162 112 M450 80 L450 104 M438 92 L462 92 M540 150 L540 174 M528 162 L552 162', width: 5 },
])

const gingerbread = picture('gingerbread', 'Gingerbread', [
  field('table', 'table', 'sky', SHEET, [40, 200]),
  field('plate', 'plate', 'pink', circ(300, 305, 262), [470, 420]),
  field('candy-1', 'first candy', 'yellow', circ(62, 62, 42), [62, 62]),
  field('candy-2', 'second candy', 'green', circ(538, 62, 42), [538, 62]),
  field('candy-3', 'third candy', 'red', circ(62, 538, 42), [62, 538]),
  field('candy-4', 'fourth candy', 'yellow', circ(538, 538, 42), [538, 538]),
  field('body', 'gingerbread body', 'brown', 'M300 225 C340 225 360 240 440 232 C502 226 510 305 448 312 L378 318 C372 370 402 420 424 468 C440 532 360 556 334 508 L300 440 L266 508 C240 556 160 532 176 468 C198 420 228 370 222 318 L152 312 C90 305 98 226 160 232 C240 240 260 225 300 225Z', [245, 415]),
  field('head', 'gingerbread head', 'brown', circ(300, 148, 92), [300, 100]),
  field('bow', 'bow tie', 'red', 'M300 250 L356 220 L356 292 L300 268 L244 292 L244 220Z', [334, 256]),
  field('button-1', 'upper button', 'green', circ(300, 322, 24), [300, 322]),
  field('button-2', 'lower button', 'yellow', circ(300, 382, 24), [300, 382]),
], [
  { d: circ(264, 142, 9), fill: 'ink' },
  { d: circ(336, 142, 9), fill: 'ink' },
  { d: 'M256 178 C275 206 325 206 344 178' },
  { d: 'M150 240 L162 256 L150 272 L162 288 L150 304 M450 240 L438 256 L450 272 L438 288 L450 304', width: 5 },
  { d: 'M186 462 L206 474 L222 460 L242 478 L254 464 M414 462 L394 474 L378 460 L358 478 L346 464', width: 5 },
])

const BOW = 'M300 215 C250 85 95 95 115 175 C128 232 235 235 300 215Z'
const present = picture('present', 'Present', [
  field('wall', 'wall', 'yellow', SHEET, [70, 80]),
  field('table', 'table', 'purple', 'M0 480 L600 480 L600 600 L0 600Z', [60, 545]),
  field('box', 'box', 'red', box(125, 290, 350, 255), [165, 330]),
  field('dot-1', 'first dot', 'sky', circ(210, 400, 30), [210, 400]),
  field('dot-2', 'second dot', 'yellow', circ(170, 490, 30), [170, 490]),
  field('dot-3', 'third dot', 'yellow', circ(400, 365, 30), [400, 365]),
  field('dot-4', 'fourth dot', 'sky', circ(420, 475, 30), [420, 475]),
  field('ribbon', 'ribbon', 'green', box(268, 290, 64, 255), [300, 430]),
  field('lid', 'lid', 'pink', box(100, 215, 400, 82, 10), [180, 256]),
  field('ribbon-lid', 'ribbon on the lid', 'green', box(264, 215, 72, 82), [300, 266]),
  field('bow-left', 'left bow', 'orange', BOW, [185, 165]),
  field('bow-right', 'right bow', 'orange', mirror(BOW), [415, 165]),
  field('knot', 'knot', 'sky', circ(300, 200, 34), [300, 200]),
], [
])

const elf = draw('elf', 'Santa’s elf', [
  sky('blue'), ground('snow', 'gray', 500),
  pair('leg', 'yellow', box(235, 440, 45, 100)),
  pair('shoe', 'red', 'M286 580 L185 580 C140 580 130 535 165 522 C168 548 200 545 228 522 L286 522Z'),
  f('coat', 'green', 'M300 285 C370 285 405 400 425 470 L175 470 C195 400 230 285 300 285Z'),
  f('belt', 'brown', box(140, 396, 320, 36), 'coat'),
  f('buckle', 'yellow', box(270, 386, 60, 56, 6)),
  pair('arm', 'green', 'M228 298 C180 318 148 360 132 408 L180 428 C195 390 215 370 248 355Z'),
  pair('mitten', 'red', disc(150, 428, 32)),
  pair('ear', 'peach', 'M212 180 C170 155 130 150 95 160 C115 215 165 245 215 240Z'),
  f('face', 'peach', disc(300, 215, 98)),
  f('collar', 'red', poly([200, 292], [400, 292], [375, 345], [337, 312], [300, 355], [263, 312], [225, 345])),
  f('hat', 'green', 'M205 165 C212 70 300 18 425 48 C400 75 388 100 396 165Z'),
  f('hat edge', 'red', box(190, 140, 220, 42, 21)),
  f('bell', 'yellow', disc(430, 56, 27)),
], [eyes(38, 215), smile(300, 250, 34), ink('M292 232 C296 240 304 240 308 232', 5),
  ink('M235 490 L280 490 M320 490 L365 490', 5), sparks([70, 90], [530, 180], [90, 330], [520, 330])])

const rudolph = draw('rudolph', 'Rudolph', [
  sky('blue'), f('moon', 'yellow', disc(70, 72, 48)),
  pair('antler', 'orange', 'M262 168 C245 135 225 125 190 128 L135 105 L142 72 L188 90 L162 42 L196 28 L224 88 C240 90 238 66 236 26 L272 24 C274 80 280 130 294 162Z'),
  pair('ear', 'brown', 'M210 215 C165 170 112 162 82 182 C92 230 150 258 210 252Z'),
  f('body', 'brown', 'M300 380 C420 380 465 480 470 610 L130 610 C135 480 180 380 300 380Z'),
  f('head', 'brown', 'M300 150 C390 150 420 220 405 290 C395 370 360 415 300 415 C240 415 205 370 195 290 C180 220 210 150 300 150Z'),
  f('muzzle', 'peach', oval(300, 342, 88, 66)),
  f('nose', 'red', disc(300, 308, 40)),
  f('end of the scarf', 'green', 'M345 445 L405 430 L425 550 L362 556Z'),
  f('scarf', 'green', 'M198 400 C260 438 340 438 402 400 L420 448 C340 490 260 490 180 448Z'),
  f('bell', 'yellow', disc(285, 478, 30)),
], [bigEyes(48, 232, 22), smile(300, 368, 30), ink('M250 185 C258 175 268 175 276 182 M350 185 C342 175 332 175 324 182', 5),
  sparks([530, 230], [520, 60], [60, 330], [80, 470], [540, 420])])

const SOCK = 'M200 150 L370 150 L370 375 C430 395 510 415 510 490 C510 565 430 575 380 562 C300 545 200 500 200 420Z'
const stocking = draw('stocking', 'Stocking', [
  wall('sky'),
  f('left teddy ear', 'brown', disc(283, 44, 28)), f('right teddy ear', 'brown', disc(373, 44, 28)),
  f('teddy', 'brown', disc(328, 88, 56)),
  f('present', 'orange', rot(box(190, 40, 74, 80), -8, 227, 80)),
  f('stocking', 'red', SOCK),
  f('upper stripe', 'yellow', box(150, 222, 260, 46), 'stocking'),
  f('lower stripe', 'yellow', box(150, 316, 260, 46), 'stocking'),
  f('heel', 'green', disc(200, 455, 82), 'stocking'),
  f('toe', 'green', disc(505, 500, 92), 'stocking'),
  f('edge', 'purple', box(172, 100, 226, 84, 20)),
  f('star', 'yellow', star(500, 200, 62)), f('ball', 'purple', disc(95, 480, 50)),
], [eyes(18, 74, 6, 328), ink('M172 120 C120 110 120 60 160 60', 8), sparks([90, 110], [90, 300], [520, 340], [470, 70])])

const LOOP = 'M250 400 C190 320 120 335 122 400 C120 465 190 480 250 400Z'
const CANE = 'M210 575 L210 215 C210 5 480 5 480 215 L480 255 L395 255 L395 215 C395 115 295 115 295 215 L295 575Z'
const candycane = draw('candy-cane', 'Candy cane', [
  sky('blue'), ground('snow', 'gray', 500),
  f('candy cane', 'pink', CANE),
  f('first stripe', 'red', poly([180, 545], [320, 470], [320, 525], [180, 600]), 'candy cane'),
  f('second stripe', 'red', poly([180, 325], [320, 250], [320, 310], [180, 385]), 'candy cane'),
  f('third stripe', 'red', poly([200, 90], [255, 60], [320, 160], [280, 200]), 'candy cane'),
  f('fourth stripe', 'red', poly([350, 30], [420, 40], [385, 160], [330, 140]), 'candy cane'),
  f('fifth stripe', 'red', poly([380, 200], [500, 155], [500, 210], [380, 250]), 'candy cane'),
  f('left bow', 'green', LOOP), f('right bow', 'green', shift(mirror(LOOP), -96, 0)),
  f('knot', 'orange', disc(252, 402, 32)),
  f('big star', 'yellow', star(95, 130, 58)), f('small star', 'yellow', star(520, 380, 50)),
], [sparks([540, 90], [60, 290], [430, 430], [345, 230])])

const bauble = draw('bauble', 'Bauble', [
  sky('sky'),
  f('branch', 'green', 'M-10 -10 L610 -10 L610 60 C520 120 410 60 300 100 C200 60 90 120 -10 60Z'),
  f('left ball', 'orange', disc(80, 205, 46)), f('right ball', 'orange', disc(520, 205, 46)),
  f('cap', 'yellow', box(260, 128, 80, 56, 8)),
  f('bauble', 'red', disc(300, 370, 200)),
  f('upper band', 'purple', box(80, 248, 440, 46), 'bauble'),
  f('lower band', 'purple', box(80, 448, 440, 46), 'bauble'),
  f('first star', 'yellow', star(172, 372, 48)), f('second star', 'yellow', star(300, 372, 54)), f('third star', 'yellow', star(428, 372, 48)),
], [ink('M80 160 L80 92 M520 160 L520 92 M300 128 L300 100', 5), ink('M60 30 L90 55 M150 25 L130 60 M230 20 L240 60 M370 20 L360 60 M450 25 L470 60 M540 25 L515 55', 5)])

const bell = draw('bell', 'Christmas bell', [
  sky('purple'), ground('snow', 'gray', 520),
  f('clapper', 'orange', disc(300, 468, 40)),
  f('bell', 'yellow', 'M300 130 C390 130 412 240 422 340 C427 390 452 400 462 435 L138 435 C148 400 173 390 178 340 C188 240 210 130 300 130Z'),
  f('band', 'red', box(120, 318, 360, 48), 'bell'),
  f('edge', 'orange', box(120, 412, 360, 46, 22)),
  pair('leaf', 'green', 'M292 122 C250 50 180 35 110 75 C145 95 140 120 160 138 C205 170 260 160 292 122Z'),
  f('left berry', 'red', disc(268, 130, 27)), f('right berry', 'red', disc(332, 130, 27)), f('top berry', 'red', disc(300, 80, 27)),
  f('left star', 'sky', star(75, 260, 48)), f('right star', 'sky', star(525, 260, 48)),
], [ink('M145 85 C190 95 230 110 262 122 M455 85 C410 95 370 110 338 122', 5), ink('M225 215 C232 190 245 175 262 168', 7), sparks([60, 420], [540, 420], [60, 60], [540, 60])])

const wreath = draw('wreath', 'Wreath', [
  f('door', 'sky', SHEET),
  f('wreath', 'green', flower(300, 285, 250, 16)), f('window', 'sky', disc(300, 285, 108)),
  ...[-90, -48, -6, 36, 144, 186, 228].map((a, i) => {
    const t = (a * Math.PI) / 180
    return f(`berry ${i + 1}`, (['yellow', 'red', 'purple', 'red', 'red', 'purple', 'red'] as const)[i],
      disc(Math.round(300 + 150 * Math.cos(t)), Math.round(285 + 150 * Math.sin(t)), 27))
  }),
  pair('ribbon', 'red', 'M292 470 L205 580 L250 580 L268 592 L318 490Z'),
  pair('bow', 'red', 'M300 455 C230 375 125 385 132 460 C135 540 235 535 300 455Z'),
  f('knot', 'orange', disc(300, 458, 34)),
], [])

const SLED = 'M130 250 C150 350 200 375 300 372 L420 372 C460 370 465 260 430 215 C500 195 540 260 525 345 C512 440 460 472 400 472 L220 472 C120 472 65 385 78 290 C85 240 120 225 130 250Z'
const sleigh = draw('sleigh', 'Sleigh', [
  sky('blue'), ground('snow', 'gray', 500), f('moon', 'yellow', disc(500, 90, 55)),
  f('purple present', 'purple', rot(box(150, 210, 96, 110), -10, 195, 260)),
  f('sack', 'brown', 'M235 372 C205 270 235 215 262 185 L245 130 L345 130 L328 185 C375 215 400 290 370 372Z'),
  f('green present', 'green', box(335, 262, 88, 120)),
  f('sleigh', 'red', SLED), f('stripe', 'yellow', box(40, 402, 520, 34), 'sleigh'),
  f('runner', 'yellow', 'M90 535 L460 535 C520 535 545 500 530 455 L565 448 C590 530 530 572 465 572 L90 572 C65 572 65 535 90 535Z'),
], [ink('M190 472 L190 535 M400 472 L400 535', 9), ink('M262 185 C285 195 305 195 328 185', 6), ink('M379 262 L379 372', 6), sparks([90, 90], [200, 60], [370, 60], [60, 190])])

const candles = draw('candles', 'Advent candles', [
  wall('blue'), floor('table', 'brown', 470),
  f('star', 'orange', star(300, 75, 62)),
  ...[120, 240, 360, 480].map((x, i) => f(`candle ${i + 1}`, 'purple', box(x - 29, 230 + i * 22, 58, 230))),
  ...[120, 240, 360, 480].map((x, i) => f(`flame ${i + 1}`, 'yellow',
    shift('M0 0 C36 36 34 70 0 70 C-34 70 -36 36 0 0Z', x, 148 + i * 22))),
  f('moss', 'green', 'M75 455 C70 395 140 385 160 415 C175 380 235 380 250 412 C265 380 335 380 350 412 C365 380 425 380 440 415 C460 385 530 395 525 455Z'),
  f('box', 'red', box(65, 440, 470, 100, 12)),
], [ink('M100 490 L500 490', 5), ink('M300 13 L300 -5', 5), sparks([80, 70], [520, 70], [180, 110], [420, 110])])

export const CHRISTMAS: Picture[] = [
  santa, tree, snowman, gingerbread, present, elf, rudolph, stocking, candycane, bauble, bell, wreath, sleigh, candles,
]
