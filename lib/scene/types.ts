export type Rect = [left: number, top: number, right: number, bottom: number];
export type RGB = [number, number, number];

/** A hole in the back wall that lets the sun in, split into a grid of panes. */
export type Opening = { rect: Rect; cols: number; rows: number; door: boolean };

/** Everything the renderers need to know about the page. Units are CSS pixels from the scene's top. */
export type View = {
  /** CSS pixels per printed dot */
  dot: number;
  width: number;
  height: number;
  viewportHeight: number;
  /** canvas size in dots */
  cols: number;
  rows: number;
  /** distance from the eye to the back wall */
  eyeDistance: number;
  /** eye height below the top of the viewport */
  horizon: number;
  /** how far the floor comes toward you */
  floorDepth: number;
  /** y of the floor line */
  floor: number;
  /** body scale: a standing person is about 1.7 units tall */
  unit: number;
  stacked: boolean;
  openings: Opening[];
};

export type Sun = { x: number; elevation: number };

/** dark, shade, sun, accent: each 0..1 */
export type Inks = [RGB, RGB, RGB, RGB];

export type Frame = {
  view: View;
  sun: Sun;
  /** scene y at the top of the viewport */
  scroll: number;
  /** scene y the room is seen from */
  eyeY: number;
  caps: number[];
  boxes: number[];
  /** headings and quiet areas painted on the wall, one pixel per dot */
  wall: HTMLCanvasElement;
  wallVersion: number;
};

export type Renderer = {
  canvas: HTMLCanvasElement;
  draw: (frame: Frame) => void;
  destroy: () => void;
};

export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);

/** Rows of dots to draw: the viewport plus a margin, so fast scrolling never shows a gap. */
export function visibleRows({ view, scroll }: Frame): [number, number] {
  const margin = view.viewportHeight * 0.25;
  const first = clamp(Math.floor((scroll - margin) / view.dot), 0, view.rows - 2);
  const last = clamp(
    Math.ceil((scroll + view.viewportHeight + margin) / view.dot),
    first + 2,
    view.rows
  );
  return [first, last];
}

export function sizeCanvas(canvas: HTMLCanvasElement, view: View) {
  if (canvas.width === view.cols && canvas.height === view.rows) return;
  canvas.width = view.cols;
  canvas.height = view.rows;
  canvas.style.width = `${view.cols * view.dot}px`;
  canvas.style.height = `${view.rows * view.dot}px`;
}
