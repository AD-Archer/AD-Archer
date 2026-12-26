import { mix, sizeCanvas, visibleRows, type Frame, type Inks, type Renderer } from './types';

const BAYER = Array.from({ length: 64 }, (_, i) => {
  const x = i & 7;
  const y = i >> 3;
  let value = 0;
  for (let k = 0; k < 3; k++) {
    const a = (x >> k) & 1;
    const b = (y >> k) & 1;
    value |= ((a ^ b) << (5 - 2 * k)) | (b << (4 - 2 * k));
  }
  return (value + 0.5) / 64;
});

type Point = [x: number, y: number, scale: number];

/** The same room without WebGL: silhouettes, sun patches and glow on a 2D canvas. */
export function createFlat(inks: Inks): Renderer | null {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const figures = document.createElement('canvas');
  const pen = figures.getContext('2d', { willReadFrequently: true });
  if (!context || !pen) return null;
  const palette = inks.map(ink => ink.map(channel => Math.round(channel * 255)));

  const draw = (frame: Frame) => {
    const { view, sun, eyeY } = frame;
    const [first, last] = visibleRows(frame);
    const { cols, dot, floor, eyeDistance } = view;
    const rows = last - first;
    const eyeX = view.width / 2;
    sizeCanvas(canvas, view);
    figures.width = cols;
    figures.height = rows;
    pen.lineCap = 'round';

    const project = (x: number, y: number, z: number): Point => {
      const w = (eyeDistance - z) / eyeDistance;
      return [(eyeX + (x - eyeX) / w) / dot, (eyeY + (y - eyeY) / w) / dot - first, 1 / w / dot];
    };
    const stroke = (from: Point, to: Point, width: number) => {
      pen.lineWidth = Math.max(1, width);
      pen.beginPath();
      pen.moveTo(from[0], from[1]);
      pen.lineTo(to[0] + 0.01, to[1]);
      pen.stroke();
    };

    const items: number[][] = [];
    for (let i = 0; i < frame.caps.length; i += 10) items.push(frame.caps.slice(i, i + 10));
    for (let i = 0; i < frame.boxes.length; i += 10) {
      const [x, y, z, , halfWidth, halfHeight, , , material] = frame.boxes.slice(i, i + 10);
      if (material === 4) continue;
      items.push([x - halfWidth, y, z, halfHeight, x + halfWidth, y, z, halfHeight, material, 0]);
    }
    items.sort((a, b) => a[2] - b[2]);

    // Blue marks shadow, green a silhouette, red the accent figure, yellow a glowing screen.
    pen.strokeStyle = '#0000ff';
    for (const [x, y, z, r, x2, y2, z2, r2] of items) {
      if (z <= 0) continue;
      const cast = (px: number, py: number, pz: number) => {
        const t = (floor - py) / sun.elevation;
        return project(px - sun.x * t, floor, Math.min(pz + t, view.floorDepth));
      };
      const from = cast(x, y, z);
      stroke(from, cast(x2, y2, z2), (r + r2) * from[2]);
    }
    for (const [x, y, z, r, x2, y2, z2, r2, material] of items) {
      const outside = z < 0;
      if (outside && !view.openings.some(({ rect }) => x > rect[0] && x < rect[2])) continue;
      pen.strokeStyle = material === 1 ? '#ff0000' : material === 5 ? '#ffff00' : '#00ff00';
      const from = project(x, y, z);
      stroke(from, project(x2, y2, z2), (r + r2) * from[2]);
    }

    const marks = pen.getImageData(0, 0, cols, rows).data;
    const wallPen = frame.wall.getContext('2d');
    if (!wallPen) return;
    const paint = wallPen.getImageData(0, first, cols, rows).data;
    const output = context.createImageData(cols, rows);
    const farEdge = 1 - view.floorDepth / eyeDistance;

    const open = (x: number, y: number) => {
      for (const { rect, cols: across, rows: down } of view.openings) {
        if (x <= rect[0] || x >= rect[2] || y <= rect[1] || y >= rect[3]) continue;
        if (across * down < 2) return true;
        const width = (rect[2] - rect[0]) / across;
        const height = (rect[3] - rect[1]) / down;
        const a = (x - rect[0]) % width;
        const b = (y - rect[1]) % height;
        return a > 2 && a < width - 2 && b > 2 && b < height - 2;
      }
      return false;
    };

    for (let j = 0; j < rows; j++) {
      const y = (j + first + 0.5) * dot;
      const down = y - eyeY;
      const inRoom = eyeY + down * farEdge < floor;
      for (let i = 0; i < cols; i++) {
        const x = (i + 0.5) * dot;
        const n = (j * cols + i) * 4;
        const threshold = BAYER[((j + first) & 7) * 8 + (i & 7)];
        let ink = 0;
        if (inRoom) {
          const t = down > 0 ? (floor - eyeY) / down : 2;
          if (t < 1) {
            const z = eyeDistance * (1 - t);
            const shaded = marks[n + 2] > 90 && marks[n + 1] < 90;
            const lit = open(mix(eyeX, x, t) + sun.x * z, floor - sun.elevation * z);
            if (lit && !shaded) ink = 2;
            else if (Math.exp(-z / (view.unit * 2.6)) * 0.6 > threshold) ink = 1;
          } else {
            if (open(x, y)) ink = 2;
            else if (
              floor - y > view.unit * 0.1 &&
              0.22 * Math.exp(-(floor - y) / (view.unit * 1.5)) > threshold
            )
              ink = 1;
            if (paint[n + 3] > 127) ink = paint[n] > 150 ? 2 : paint[n + 1] > 150 ? 1 : 0;
          }
        }
        if (marks[n + 3] > 127 && marks[n + 2] < 90) {
          const red = marks[n] > 127;
          const green = marks[n + 1] > 127;
          ink = red && green ? 2 : red ? 3 : 0;
        }
        output.data.set(palette[ink], n);
        output.data[n + 3] = 255;
      }
    }
    context.putImageData(output, 0, first);
  };

  return { canvas, draw, destroy: () => canvas.remove() };
}
