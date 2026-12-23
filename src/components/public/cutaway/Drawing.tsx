import { memo } from 'react'

/**
 * The house, cut open: one section drawing in plain SVG lines, 1520 by 1690 units, about 44 units to
 * a foot. It is drawn once, as a symbol; the large view and the small details on phones are the same
 * drawing seen through different windows.
 *
 * Line weights (classes in index.css): `dw-cut` for what the saw went through, `dw-line` for what is
 * seen beyond it, `dw-hair` for hatching. The parts of point 1 to 8 are filled with --k1 … --k8 (the
 * thing itself) and --t2 / --t8 (the space around it), so choosing a point only changes one variable.
 */

const RIDGE = 680
const PITCH = 10 / 12
/** Height of the roof at x, `d` units below its surface. */
const roof = (x: number, d = 0) => 90 + d + Math.abs(x - RIDGE) * PITCH
const n1 = (v: number) => Math.round(v * 10) / 10
const poly = (...p: [number, number][]) => `M${p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z`
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`
const range = (from: number, to: number, step: number) => {
  const out: number[] = []
  for (let v = from; v <= to + 0.001; v += step) out.push(v)
  return out
}
/** The other half of the house is the same wall, turned around. */
const MIRROR = 'matrix(-1 0 0 1 1360 0)'

/* ---- repeated patterns, worked out once ---- */

const SHINGLES = (() => {
  const courses = 26
  const step = (RIDGE - 40) / courses
  const left: [number, number][] = []
  for (let i = 0; i < courses; i++) {
    const a = 40 + i * step
    left.push([a, roof(a) - 8], [a + step, roof(a + step) - 1])
  }
  const right = left.map(([x, y]) => [1360 - x, y] as [number, number]).reverse()
  return poly(...left, ...right, [1320, roof(1320, 12)], [RIDGE, roof(RIDGE, 12)], [40, roof(40, 12)])
})()

const BATT = (() => {
  let d = 'M156 614'
  for (let x = 156; x < 1200; x += 16) d += `C${x + 3} 614 ${x - 4} 586 ${x + 8} 586C${x + 20} 586 ${x + 13} 614 ${x + 16} 614`
  return d
})()

const SIDING = range(668, 1396, 26)
  .map((y) => `M91 ${y}L84 ${y + 25}H91`)
  .join('')

const wallBatt = (from: number, to: number) => {
  let d = `M100 ${from}`
  let side = 1
  for (let y = from; y + 11 <= to; y += 11) {
    d += side > 0 ? `C112 ${y} 119 ${y + 2} 119 ${y + 5.5}S112 ${y + 11} 100 ${y + 11}` : `C97 ${y} 97 ${y + 11} 100 ${y + 11}`
    side = -side
  }
  return d
}

const bricks = (x0: number, x1: number, y0: number, y1: number) => {
  let d = ''
  range(y0, y1 - 6, 11).forEach((y, i) => {
    if (y > y0) d += `M${x0} ${y}H${x1}`
    range(x0 + (i % 2 ? 12 : 24), x1 - 4, 24).forEach((x) => (d += `M${x} ${y}v${Math.min(11, y1 - y)}`))
  })
  return d
}

const joists = (y: number, h: number, from: number, to: number) =>
  range(from, to, 58)
    .map((x) => `${box(x, y, 10, h)}M${x} ${y}l10 ${h}M${x + 10} ${y}l-10 ${h}`)
    .join('')

const STUDS = range(156, 1204, 58)
  .filter((x) => roof(x, 62) < 566)
  .map((x) => `M${x} ${n1(roof(x, 60))}V584M${x + 8} ${n1(roof(x + 8, 60))}V584`)
  .join('')

const BEADBOARD = range(138, 516, 14)
  .map((x) => `M${x} 866V988`)
  .join('')

const BLOCKS = (() => {
  let d = ''
  range(1444, 1574, 29.2).forEach((y, i) => {
    d += `M90 ${n1(y)}H126`
    d += i % 2 ? `M108 ${n1(y)}v29.2` : ''
  })
  return d
})()

/* ---- parts ---- */

/** A double-hung window seen from inside: casing, two sashes, `cols` panes in the upper one. */
function Window({ x, y, w, h, cols = 3 }: { x: number; y: number; w: number; h: number; cols?: number }) {
  const mid = y + h / 2
  const pane = (w - 8) / cols
  return (
    <>
      <path className="dw-line dw-k5" d={box(x - 9, y - 11, w + 18, h + 18)} />
      <path className="dw-line dw-k5" d={box(x - 14, y + h + 1, w + 28, 7)} />
      <path className="dw-line dw-paper" d={`${box(x, y, w, h)}${box(x + 4, y + 4, w - 8, h / 2 - 6)}${box(x + 4, mid + 2, w - 8, h / 2 - 6)}`} />
      <path
        className="dw-hair"
        d={`${range(1, cols - 1, 1)
          .map((i) => `M${x + 4 + pane * i} ${y + 4}V${mid - 2}`)
          .join('')}M${x + 4} ${y + h / 4 + 1}H${x + w - 4}`}
      />
    </>
  )
}

/** The outside wall, cut: siding, sheathing, batt insulation, drywall, and one window sawn through. */
function OutsideWall() {
  return (
    <>
      <path className="dw-paper" d={box(91, 654, 33, 782)} />
      <path className="dw-line" d={SIDING} />
      <path className="dw-hair" d={wallBatt(672, 716) + wallBatt(870, 984) + wallBatt(1054, 1392)} />
      <path className="dw-line" d="M97 654V1436M120 654V1000M120 1040V1404" />
      <path className="dw-cut" d="M91 654V1436M124 654V1000M124 1040V1404" />
      <path className="dw-line" d={`${box(97, 654, 23, 7)}${box(97, 661, 23, 7)}${box(97, 992, 23, 8)}${box(97, 1040, 23, 7)}${box(97, 1396, 23, 8)}`} />
      {/* the bathroom window, in section */}
      <path className="dw-paper" d={box(80, 724, 46, 134)} />
      <path className="dw-line dw-k5" d={`${box(88, 720, 38, 12)}${box(82, 854, 50, 9)}`} />
      <path className="dw-line dw-paper" d={`${box(103, 732, 7, 62)}${box(108, 790, 7, 64)}`} />
      {/* rim and sill */}
      <path className="dw-line" d={`${box(97, 1006, 12, 30)}${box(97, 1410, 12, 26)}`} />
    </>
  )
}

function Eave() {
  return (
    <>
      <path className="dw-line dw-paper" d={box(48, 660, 43, 6)} />
      <path className="dw-line dw-paper" d={poly([40, roof(40, 4)], [48, roof(48, 4)], [48, 668], [40, 668])} />
      {/* gutter */}
      <path className="dw-line dw-k3" d="M40 628V652H24C17 652 22 642 15 637V626H20V633" />
    </>
  )
}

function Foundation() {
  return (
    <>
      <path className="dw-line dw-k8" d={box(66, 1590, 84, 32)} />
      <path className="dw-hair" d="M78 1602h1M96 1611h1M118 1600h1M131 1612h1M88 1614h1M108 1606h1M140 1603h1" />
      <circle className="dw-ink" cx="92" cy="1604" r="2.6" />
      <circle className="dw-ink" cx="124" cy="1604" r="2.6" />
      <path className="dw-cut dw-k8" d={box(90, 1444, 36, 146)} />
      <path className="dw-line" d={BLOCKS} />
      <path className="dw-line dw-paper" d={box(90, 1436, 36, 8)} />
    </>
  )
}

export const Drawing = memo(function Drawing() {
  return (
    <>
      {/* ---------- attic ---------- */}
      <path className="dw-t2" d={poly([RIDGE, roof(RIDGE, 60)], [1239, 616], [121, 616])} />
      <path className="dw-hair" d={STUDS} />
      <path className="dw-line dw-paper" d="M654 262V206L680 184L706 206V262Z" />
      <path className="dw-hair" d={range(212, 254, 8).map((y) => `M658 ${y}H702`).join('')} />
      <path className="dw-line dw-paper" d={box(462, 322, 436, 22)} />
      {/* a bulb on a cord */}
      <path className="dw-line" d="M612 344V388" />
      <circle className="dw-line dw-k6" cx="612" cy="396" r="8" />

      <path className="dw-k2" d={box(130, 584, 1100, 32)} />
      <path className="dw-line" d={BATT} />
      {/* two cartons on a board */}
      <path className="dw-line dw-paper" d={`${box(568, 578, 142, 6)}${box(584, 526, 66, 52)}${box(656, 544, 46, 34)}`} />
      <path className="dw-line" d="M584 538H650M611 526V552H623V526M656 552H702" />
      <path className="dw-line dw-paper" d={box(92, 616, 1176, 32)} />
      <path className="dw-cut dw-paper" d={box(92, 648, 1176, 6)} />

      {/* rafters, ridge board, sheathing, shingles */}
      <path
        className="dw-line dw-paper"
        d={poly([48, roof(48, 20)], [RIDGE, roof(RIDGE, 20)], [RIDGE, roof(RIDGE, 60)], [92, 640], [71, 658], [48, 658])}
      />
      <path
        className="dw-line dw-paper"
        d={poly([1312, roof(48, 20)], [RIDGE, roof(RIDGE, 20)], [RIDGE, roof(RIDGE, 60)], [1268, 640], [1289, 658], [1312, 658])}
      />
      <path className="dw-line dw-paper" d={box(674, 112, 12, 58)} />
      <path className="dw-line dw-k1" d={poly([42, roof(42, 12)], [RIDGE, roof(RIDGE, 12)], [1318, roof(42, 12)], [1318, roof(42, 20)], [RIDGE, roof(RIDGE, 20)], [42, roof(42, 20)])} />
      <path className="dw-cut dw-k1" d={SHINGLES} />
      <path className="dw-line dw-k1" d={poly([658, 99], [680, 80], [702, 99], [702, 107], [680, 88.5], [658, 107])} />
      <Eave />
      <g transform={MIRROR}>
        <Eave />
      </g>

      {/* ---------- second floor ---------- */}
      <path className="dw-paper" d={box(124, 654, 1112, 346)} />
      {/* bathroom */}
      <path className="dw-hair" d={BEADBOARD} />
      <path className="dw-line" d="M124 858H524M124 866H524M124 988H524" />
      <path className="dw-line dw-paper" d={box(378, 716, 60, 112)} />
      <path className="dw-hair" d="M390 800L424 744M402 808L428 766" />
      <path className="dw-line dw-k6" d={`${box(388, 694, 40, 8)}M394 702l-3 9h12l-3 -9M416 702l-3 9h12l-3 -9`} />
      <path className="dw-line dw-k4" d="M370 870H446C446 888 434 894 422 896L416 990H424V1000H392V990H400L394 896C382 894 370 888 370 870Z" />
      <path className="dw-line" d="M408 870V850C408 842 420 842 420 850M400 862H416" />
      <path className="dw-line dw-k4" d={`${box(462, 872, 54, 6)}${box(465, 878, 48, 44)}`} />
      <path className="dw-line dw-k4" d="M463 928C463 922 515 922 515 928C515 952 503 962 500 968L503 1000H475L478 968C475 962 463 952 463 928Z" />
      <path className="dw-line" d="M465 934C478 940 500 940 513 934M471 886h7" />
      {/* tub, shower */}
      <path className="dw-line dw-k4" d="M150 913C151 962 166 978 192 980H304C330 978 344 958 346 913Z" />
      <path className="dw-line dw-k4" d="M144 904H352A4.5 4.5 0 0 1 352 913H144A4.5 4.5 0 0 1 144 904Z" />
      <path className="dw-line dw-paper" d="M178 978C170 984 180 990 172 1000H190C194 992 190 986 194 980ZM318 978C326 984 316 990 324 1000H306C302 992 306 986 302 980Z" />
      <path className="dw-line" d="M358 900V728C358 706 326 706 326 726M362 900V728C362 700 322 700 322 726M354 868h12" />
      <path className="dw-line dw-k4" d="M314 726H334L338 734H310Z" />
      {/* partition with the drain stack inside */}
      <path className="dw-line dw-paper" d={`${box(524, 654, 16, 346)}${box(524, 1040, 16, 364)}`} />

      {/* bedroom */}
      <Window x={566} y={716} w={108} h={170} />
      <path className="dw-line" d="M540 988H716M786 988H1236" />
      <path className="dw-line dw-k7" d={box(590, 978, 58, 16)} />
      <path className="dw-hair" d={range(598, 640, 8).map((x) => `M${x} 981v10`).join('')} />
      {/* the far bedroom: only seen on very wide screens */}
      <Window x={1086} y={716} w={108} h={170} />
      <path className="dw-line dw-paper" d="M826 1000V872H838V1000M838 940H1040V976H838M1040 1000V918H1050V1000M838 940C842 924 880 922 886 940M838 984H1040" />
      <path className="dw-line dw-paper" d={`${box(888, 736, 104, 74)}${box(898, 746, 84, 54)}`} />

      {/* floor between the storeys, joists end on */}
      <path className="dw-cut dw-paper" d={box(124, 1000, 1112, 40)} />
      <path className="dw-line" d="M124 1006H1236M124 1035H1236" />
      <path className="dw-hair" d={joists(1006, 29, 150, 1220)} />

      {/* ---------- first floor ---------- */}
      <path className="dw-paper" d={box(124, 1040, 1112, 364)} />
      <path className="dw-line" d="M124 1392H144M256 1392H524M540 1392H690M900 1392H1236" />
      {/* back door */}
      <path className="dw-line dw-k5" d={box(138, 1100, 124, 304)} />
      <path className="dw-line dw-k5" d={box(147, 1110, 106, 294)} />
      <path className="dw-line dw-paper" d={box(161, 1126, 78, 104)} />
      <path className="dw-line" d="M187 1126V1230M213 1126V1230M161 1161H239M161 1196H239" />
      <path className="dw-line" d={`${box(161, 1248, 34, 134)}${box(205, 1248, 34, 134)}`} />
      <circle className="dw-line dw-paper" cx="245" cy="1262" r="4.5" />
      {/* kitchen counter, sink, window */}
      <Window x={384} y={1098} w={94} h={128} />
      <path className="dw-line dw-paper" d={box(344, 1276, 176, 116)} />
      <path className="dw-line dw-paper" d={box(352, 1392, 168, 12)} />
      <path className="dw-line dw-paper" d={box(338, 1267, 186, 9)} />
      <path className="dw-line" d={`${box(351, 1316, 76, 68)}${box(434, 1316, 79, 68)}M420 1328v14M441 1328v14M351 1310H382M480 1310H513`} />
      <path className="dw-line dw-k4" d="M386 1267H476V1304H386Z" />
      <path className="dw-line" d="M428 1267V1236C428 1220 450 1220 450 1234V1240M434 1267V1238C434 1227 445 1227 445 1236V1240M422 1258h18" />
      {/* a level, left on the counter */}
      <path className="dw-line dw-paper" d={box(488, 1260, 34, 7)} />
      <path className="dw-ink" d={box(502, 1261.5, 6, 4)} />
      {/* electrical: panel, conduit, lights, outlets */}
      <path className="dw-wire" d="M290 1130V1022H552V333H600M552 672H424V694M306 1130V1048H500V1236M298 1226V1352" />
      <path className="dw-line dw-k6" d={box(272, 1130, 52, 98)} />
      <path className="dw-line" d={box(278, 1137, 40, 84)} />
      <path className="dw-hair" d={range(1148, 1210, 9).map((y) => `M284 ${y}h12M300 ${y}h12`).join('')} />
      <path className="dw-line dw-k6" d={`${box(494, 1236, 12, 18)}${box(292, 1352, 12, 18)}`} />
      <path className="dw-hair" d="M498 1241v3M502 1241v3M296 1357v3M300 1357v3" />

      {/* utility closet: furnace, water heater, shared flue */}
      <path className="dw-line dw-k7" d={poly([577, 1214], [577, 1146], [698, 1124], [698, 1136], [589, 1156], [589, 1214])} />
      <path className="dw-line dw-k7" d={poly([653, 1222], [653, 1144], [663, 1142], [663, 1222])} />
      <path className="dw-line dw-k7" d={box(548, 1214, 70, 190)} />
      <path className="dw-line" d="M548 1262H618M548 1366H618M560 1230H606M560 1240H606M560 1250H606" />
      <path className="dw-hair" d="M556 1374h54M556 1382h54M556 1390h54" />
      <path className="dw-line dw-k4" d="M632 1240C632 1230 684 1230 684 1240V1396H632Z" />
      <path className="dw-line" d="M632 1258H684M632 1378H684M640 1396V1404M676 1396V1404M648 1222H668L672 1232H644Z" />
      <path className="dw-line dw-paper" d={box(650, 1352, 16, 18)} />
      <path className="dw-line" d="M640 1233V1184H540M676 1233V1172H540M684 1270H688V1388" />
      <path className="dw-line dw-paper" d={box(690, 1040, 8, 364)} />

      {/* sitting room: only seen on very wide screens */}
      <Window x={1086} y={1104} w={108} h={170} />
      <path className="dw-line dw-paper" d="M930 1404V1330C930 1318 950 1318 950 1330V1350H1050V1330C1050 1318 1070 1318 1070 1330V1404H1060V1394H940V1404ZM950 1350V1296C950 1288 1050 1288 1050 1296V1350M950 1372H1050M1000 1296V1372" />
      <path className="dw-line dw-paper" d="M1140 1404V1296H1144V1404M1128 1404H1156M1124 1300L1132 1262H1152L1160 1300Z" />

      {/* ground floor and crawl space */}
      <path className="dw-t8" d={box(126, 1444, 1108, 132)} />
      <path className="dw-cut dw-paper" d={box(124, 1404, 1112, 6)} />
      <path className="dw-line dw-k8" d={joists(1410, 34, 150, 1220)} />
      <path className="dw-line" d="M124 1444H1236" />
      <path className="dw-cut" d="M126 1575C210 1571 300 1578 404 1574S600 1577 700 1574S1000 1578 1234 1574" />
      <path className="dw-hair" d="M126 1581C210 1577 300 1584 404 1580S600 1583 638 1580" />

      {/* drains, supply, stack */}
      <path className="dw-line dw-k4" d={poly([126, 1549], [527, 1528], [527, 1540], [126, 1561])} />
      <path className="dw-line dw-k4" d={`${box(427, 1410, 8, 122)}${box(404, 1000, 8, 20)}${box(485, 1000, 8, 20)}${box(326, 1000, 8, 16)}`} />
      <path className="dw-line dw-k4" d={poly([326, 1014], [527, 1022], [527, 1031], [326, 1023])} />
      <path className="dw-line dw-k4" d={box(527, 166, 10, 1374)} />
      <path className="dw-line dw-k1" d={poly([516, roof(516) - 4], [525, 190], [539, 190], [548, roof(548) - 4])} />

      {/* ducts */}
      <path className="dw-line dw-k7" d={`${box(560, 1404, 46, 80)}`} />
      <path className="dw-line dw-k7" d={box(276, 1484, 336, 30)} />
      <path className="dw-line dw-k7" d={box(280, 1404, 36, 80)} />
      <path className="dw-hair" d="M340 1484v30M400 1484v30M460 1484v30M520 1484v30M580 1484v30M286 1407v3M292 1407v3M298 1407v3M304 1407v3M310 1407v3" />
      <path className="dw-line" d="M370 1444V1484M490 1444V1484" />

      {/* pier under the girder */}
      <path className="dw-line dw-k8" d={`${box(616, 1590, 64, 26)}${box(626, 1474, 44, 116)}`} />
      <path className="dw-hair" d="M626 1503H670M626 1532H670M626 1561H670M648 1474v29M648 1532v29" />
      <path className="dw-line dw-k8" d={`${box(630, 1444, 12, 30)}${box(642, 1444, 12, 30)}${box(654, 1444, 12, 30)}`} />

      {/* ---------- outside walls and foundation ---------- */}
      <OutsideWall />
      <Foundation />
      <g transform={MIRROR}>
        <OutsideWall />
        <Foundation />
      </g>

      {/* ---------- chimney: footing, hearth, shaft, cap ---------- */}
      <path className="dw-line dw-k8" d={`${box(688, 1590, 220, 32)}${box(698, 1444, 200, 146)}`} />
      <path className="dw-hair" d={bricks(698, 898, 1444, 1590)} />
      <path className="dw-line dw-paper" d={poly([718, 30], [786, 30], [786, 1186], [898, 1246], [898, 1404], [698, 1404], [698, 1206], [718, 1186])} />
      <path className="dw-line dw-k1" d={poly([718, 34], [786, 34], [786, roof(786) - 6], [718, roof(718) - 6])} />
      <path className="dw-hair" d={bricks(718, 786, 35, 1186) + bricks(698, 898, 1250, 1404)} />
      <path className="dw-line dw-paper" d={box(750, 1308, 96, 96)} />
      <path className="dw-line dw-paper" d={box(742, 1296, 112, 12)} />
      <path className="dw-line" d="M762 1396H834M770 1388H826M780 1380H816" />
      <path className="dw-line dw-paper" d={box(690, 1240, 216, 10)} />
      <path className="dw-line dw-k1" d={`${box(712, 22, 80, 12)}${box(734, 4, 36, 18)}`} />
      {/* stepped flashing where the brick meets the shingles */}
      <path className="dw-line dw-paper" d="M714 112V96H732V111H750V126H768V141H790V176Z" />

      {/* ---------- downspout, splash block, ground ---------- */}
      <path className="dw-line dw-k3" d={poly([22, 652], [34, 652], [34, 662], [78, 694], [78, 1420], [44, 1448], [36, 1438], [66, 1413], [66, 700], [22, 668])} />
      <path className="dw-line" d="M62 780h20M62 1000h20M62 1240h20" />
      <path className="dw-line dw-k3" d={poly([-2, 1470], [4, 1456], [54, 1461], [62, 1470])} />
      <path
        className="dw-hair"
        d={[12, 30, 48, 1300, 1318, 1336, 1392, 1410, 1428, 1470, 1488]
          .map((x) => `M${x} 1482l-12 14`)
          .concat([180, 198, 216, 420, 438, 456, 940, 958, 976, 1120, 1138, 1156].map((x) => `M${x} 1598l-12 14`))
          .join('')}
      />
      <path className="dw-hair" d="M290 1626c4 -5 14 -5 16 0s-14 6 -16 0M540 1636c4 -4 12 -4 14 0s-12 5 -14 0M24 1546c4 -5 14 -5 16 0s-14 6 -16 0M48 1650c3 -4 10 -4 12 0s-10 5 -12 0" />
    </>
  )
})
