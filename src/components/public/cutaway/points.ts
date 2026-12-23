/**
 * The eight numbered points of the cutaway drawing, from the roof down. Edit the words here: the list
 * beside the drawing, the small label in the drawing and the numbers on the photo all follow.
 *
 * at:   where the number sits in the drawing (the drawing is 1520 wide and 1690 high)
 * crop: the detail of the same drawing that phones show next to the text: x, y and size of a square
 */
export interface Point {
  n: number
  name: string
  text: string
  at: [number, number]
  labelSide: 'left' | 'right'
  crop: [number, number, number]
}

export const POINTS: Point[] = [
  {
    n: 1,
    name: 'Roof',
    text: 'Shingles, flashing, roof vents and the chimney.',
    at: [330, 404],
    labelSide: 'right',
    crop: [560, -6, 262],
  },
  {
    n: 2,
    name: 'Attic',
    text: 'Framing, insulation and air flow, and stains left by an old leak.',
    at: [452, 512],
    labelSide: 'right',
    crop: [206, 398, 262],
  },
  {
    n: 3,
    name: 'Gutters and drainage',
    text: 'Where the rain goes: gutters, downspouts and the slope of the ground.',
    at: [72, 822],
    labelSide: 'right',
    crop: [-22, 580, 218],
  },
  {
    n: 4,
    name: 'Plumbing',
    text: 'Faucets, tubs and toilets are run. Visible pipes and the water heater are looked over.',
    at: [246, 946],
    labelSide: 'right',
    crop: [300, 790, 252],
  },
  {
    n: 5,
    name: 'Windows and doors',
    text: 'Opened, closed and locked, with a look at the frames and seals.',
    at: [200, 1332],
    labelSide: 'right',
    crop: [520, 680, 236],
  },
  {
    n: 6,
    name: 'Electrical',
    text: 'The panel, the visible wiring, and a sample of the outlets and switches.',
    at: [298, 1178],
    labelSide: 'right',
    crop: [252, 1058, 236],
  },
  {
    n: 7,
    name: 'Heating and cooling',
    text: 'Turned on with the normal controls. Filter, flue and visible ducts.',
    at: [583, 1338],
    labelSide: 'left',
    crop: [500, 1160, 250],
  },
  {
    n: 8,
    name: 'Foundation and crawl space',
    text: 'Footings, piers and floor framing, and any sign of water.',
    at: [206, 1532],
    labelSide: 'right',
    crop: [40, 1410, 236],
  },
]

export const DRAWING = { width: 1520, height: 1690, grade: 1470 }
