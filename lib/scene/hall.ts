import {
  drawLaptop,
  drawPerson,
  drawPlant,
  drawStool,
  drawTable,
  Shapes,
  type Person,
  type Seat,
} from './figures';
import { createFlat } from './flat';
import { createPress } from './press';
import {
  clamp,
  ease,
  mix,
  type Frame,
  type Inks,
  type Rect,
  type Renderer,
  type RGB,
  type View,
} from './types';

const hex = (value: string): RGB => [
  parseInt(value.slice(1, 3), 16) / 255,
  parseInt(value.slice(3, 5), 16) / 255,
  parseInt(value.slice(5, 7), 16) / 255,
];

// The dark ink equals --background, so the room has no visible edge against the rest of the page.
const INKS: Inks = [hex('#0b0b0f'), hex('#8c2a45'), hex('#f8efdd'), hex('#ff3b57')];

/** People move on twelves, like stop-motion, so walking costs 12 prints a second and not 60. */
const STEP = 1 / 12;
const MIN_PRINT_GAP = 33;
const WALK_SPEED = 2.5;
const STACKED_BELOW = 1024;
/** The eye follows the page only part of the way down, so the floor stays in sight while you scroll. */
const EYE_DRIFT = 0.3;

const turnToward = (from: number, to: number, amount: number) =>
  from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * amount;

/**
 * Builds the hall behind the content in `root` and returns a function that removes it.
 *
 * The page is the floor plan. Inside root: [data-wall] sets the floor line, [data-open="4x5"] is a
 * window, [data-door] a doorway, [data-paint] a heading painted on the wall, [data-quiet] an area
 * kept dark behind small text, and [data-frame] a picture that gets a frame.
 */
export function mountHall(root: HTMLElement, host: HTMLElement): () => void {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const listeners = new AbortController();
  const { signal } = listeners;

  const wall = document.createElement('canvas');
  const brush = wall.getContext('2d', { willReadFrequently: true });
  let wallVersion = 0;

  let view: View;
  let rootTop = 0;
  let renderer: Renderer | null = null;
  let furniture = new Shapes();
  let seats: Seat[] = [];
  let people: Person[] = [];
  let nextId = 100;
  const seated: (Person | null)[] = [];
  let timers: { at: number; run: () => void }[] = [];
  let clock = 0;

  const sun = { x: still ? 0.62 : -0.5, elevation: still ? 0.5 : 1.25 };
  const sunTarget = { x: 0.62, elevation: 0.5 };

  let frameRequest = 0;
  let lastFrame = 0;
  let lastPrint = 0;
  let accumulated = 0;
  let dirty = true;
  let scrolled = true;
  let moving = true;
  let visible = true;
  let destroyed = false;

  // ---------- layout ----------

  const rectOf = (element: Element): Rect => {
    const box = element.getBoundingClientRect();
    const origin = root.getBoundingClientRect();
    return [
      box.left - origin.left,
      box.top - origin.top,
      box.right - origin.left,
      box.bottom - origin.top,
    ];
  };

  const doorway = () => {
    const { rect } = view.openings.find(opening => opening.door) ?? view.openings[0];
    return { x: (rect[0] + rect[2]) / 2, width: rect[2] - rect[0] };
  };

  function measure() {
    const width = root.clientWidth;
    const height = root.offsetHeight;
    const viewportHeight = window.innerHeight;
    const density = window.devicePixelRatio || 1;
    const dot = Math.max(1, Math.round(2 * density)) / density;
    const stacked = width < STACKED_BELOW;
    rootTop = root.getBoundingClientRect().top + window.scrollY;

    const wallElement = root.querySelector('[data-wall]') ?? root;
    const floor = rectOf(wallElement)[3];
    const eyeDistance = Math.max(640, width * 0.85);
    const horizon = Math.min(viewportHeight * (stacked ? 0.42 : 0.3) - rootTop, floor - 120);
    // The boards should just reach the bottom of the scene when it is seen from the top of the page.
    const depth = clamp(1 - (floor - horizon) / (height - horizon), 0.3, 0.62);

    view = {
      dot,
      width,
      height,
      viewportHeight,
      cols: Math.ceil(width / dot),
      rows: Math.ceil(height / dot),
      eyeDistance,
      horizon,
      floorDepth: eyeDistance * depth,
      floor,
      unit: clamp(width * 0.061, 50, 96),
      stacked,
      openings: [...root.querySelectorAll<HTMLElement>('[data-open]')]
        .filter(element => element.offsetWidth > 0)
        .map(element => {
          const [cols, rows] = (element.dataset.open ?? '1x1').split('x').map(Number);
          return { rect: rectOf(element), cols, rows, door: 'door' in element.dataset };
        }),
    };
    furnish();
    paintWall();
    dirty = true;
  }

  function furnish() {
    const { unit: u, width, floor, floorDepth, stacked } = view;
    furniture = new Shapes();
    seats = [];
    const tables = stacked
      ? [{ x: width * 0.5, z: floorDepth * 0.62, places: [-0.95, 0, 0.95], sides: [-1, 1] }]
      : [
          {
            x: width * 0.755,
            z: floorDepth * 0.34,
            places: [-1.55, -0.5, 0.55, 1.6],
            sides: [-1, 1],
          },
          { x: width * 0.68, z: floorDepth * 0.82, places: [-0.75, 0.75], sides: [1] },
        ];
    let id = 1;
    tables.forEach((table, t) => {
      const half = (Math.max(...table.places) + 0.55) * u;
      drawTable(furniture, table.x, table.z, half, floor, u, id++);
      for (const toward of table.sides as (1 | -1)[]) {
        table.places.forEach((place, i) => {
          const x = table.x + (place + toward * 0.08) * u;
          const z = table.z + toward * 0.74 * u;
          const seat = {
            x,
            z,
            facing: toward === 1 ? 0 : Math.PI,
            approach: z + toward * 0.5 * u,
          };
          seats.push(seat);
          drawStool(furniture, seat, floor, u, id++);
          if ((i + t + (toward === 1 ? 0 : 1)) % 3 !== 2) {
            drawLaptop(furniture, x, table.z, toward, floor, u, id);
          }
          id += 2;
        });
      }
      // mugs
      for (const place of [-0.28, 0.82]) {
        const x = table.x + place * u;
        furniture.cap(
          [x, floor - 0.8 * u, table.z],
          0.04 * u,
          [x, floor - 0.86 * u, table.z],
          0.045 * u,
          2,
          id++
        );
      }
    });
    if (!stacked) drawPlant(furniture, width * 0.965, u * 0.5, floor, u);

    // door leaves, folded back into the room
    for (const { rect, door } of view.openings) {
      if (!door) continue;
      const leaf = (rect[2] - rect[0]) / 4;
      for (const x of [rect[0] - 2, rect[2] + 2]) {
        furniture.box(
          [x, (rect[1] + rect[3]) / 2, leaf],
          0,
          [2, (rect[3] - rect[1]) / 2, leaf],
          0,
          4,
          id++
        );
      }
    }
  }

  function paintWall() {
    if (!brush) return;
    const { cols, rows, dot } = view;
    wall.width = cols;
    wall.height = rows;
    brush.setTransform(1 / dot, 0, 0, 1 / dot, 0, 0);
    const origin = root.getBoundingClientRect();

    brush.fillStyle = '#000';
    for (const element of root.querySelectorAll('[data-quiet]')) {
      const [left, top, right, bottom] = rectOf(element);
      brush.fillRect(left - 12, top - 8, right - left + 24, bottom - top + 16);
    }
    for (const element of root.querySelectorAll('[data-frame]')) {
      const [left, top, right, bottom] = rectOf(element);
      const border = (inset: number, color: string) => {
        brush.fillStyle = color;
        brush.fillRect(
          left - inset,
          top - inset,
          right - left + inset * 2,
          bottom - top + inset * 2
        );
      };
      border(14, '#ff0000');
      border(10, '#000');
    }

    // Headings are rasterised at the picture's own dot size, exactly where the browser set them.
    const range = document.createRange();
    for (const element of root.querySelectorAll('[data-paint]')) {
      const style = getComputedStyle(element);
      brush.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if ('letterSpacing' in brush) {
        brush.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
      }
      brush.fillStyle = '#ff0000';
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        for (const match of node.data.matchAll(/\S+/g)) {
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const box = range.getBoundingClientRect();
          if (!box.width) continue;
          const metrics = brush.measureText(match[0]);
          const baseline =
            box.top -
            origin.top +
            (box.height + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
          brush.fillText(match[0], box.left - origin.left, baseline);
        }
      }
    }
    wallVersion++;
  }

  const eyeY = () => view.horizon + Math.max(0, window.scrollY - rootTop) * EYE_DRIFT;

  // ---------- people ----------

  function createPerson(overrides: Partial<Person> = {}): Person {
    const id = (nextId++ % 150) + 100;
    const person: Person = {
      id,
      seed: (id * 7919) % 97,
      x: 0,
      z: 0,
      angle: 0,
      restAngle: 0,
      phase: 0,
      gait: 0,
      sitting: 0,
      path: [],
      seat: null,
      host: false,
      size: 0.93 + ((id * 31) % 11) / 90,
      ...overrides,
    };
    people.push(person);
    return person;
  }

  const later = (seconds: number, run: () => void) => timers.push({ at: clock + seconds, run });
  const aisle = () => doorway().x - view.unit * (view.stacked ? 0 : 0.25);

  function placeInSeat(person: Person, index: number) {
    const seat = seats[index];
    seated[index] = person;
    Object.assign(person, {
      seat: index,
      x: seat.x,
      z: seat.z,
      angle: seat.facing,
      sitting: 1,
      gait: 0,
      path: [],
    });
  }

  function arrive() {
    const order = [3, 8, 1, 4, 6, 0, 2, 5, 7, 9];
    const index = order.find(i => i < seats.length && !seated[i]);
    if (index === undefined) return;
    const person = createPerson();
    if (still) {
      placeInSeat(person, index);
      return;
    }
    const seat = seats[index];
    const { x, width } = doorway();
    person.x = x + width * 1.4;
    person.z = -view.unit * 1.1;
    person.seat = index;
    seated[index] = person;
    person.path = [
      [x, -view.unit * 0.8],
      [x, view.unit * 0.5],
      [aisle(), seat.approach],
      [seat.x, seat.approach],
      'sit',
    ];
  }

  function leave(person: Person) {
    if (person.seat === null) return;
    const seat = seats[person.seat];
    seated[person.seat] = null;
    person.seat = null;
    const { x, width } = doorway();
    person.path = [
      'stand',
      [seat.x, seat.approach],
      [aisle(), seat.approach],
      [x, view.unit * 0.5],
      [x, -view.unit],
      [x - width * 1.6, -view.unit * 1.1],
      'gone',
    ];
    later(2.5, arrive);
  }

  const hostSpot = (): [number, number] =>
    view.stacked
      ? [view.width * 0.2, view.floorDepth * 0.2]
      : [view.width * 0.445, view.floorDepth * 0.46];

  function populate() {
    const start = (view.stacked ? [0, 2, 4] : [0, 2, 5, 7, 9]).filter(i => i < seats.length);
    for (const index of start) placeInSeat(createPerson(), index);

    const [x, z] = hostSpot();
    const antonio = createPerson({ host: true, seed: 3, size: 1.04, restAngle: 2.55 });
    if (still) {
      Object.assign(antonio, { x, z, angle: antonio.restAngle });
      for (let i = 0; i < 3; i++) arrive();
      return;
    }
    const door = doorway();
    Object.assign(antonio, { x: door.x, z: -view.unit * 1.4, angle: Math.PI });
    antonio.path = [[door.x, view.unit * 0.5], [x, z], 'turn'];
    for (const seconds of [1.6, 2.6, 4.1]) later(seconds, arrive);
  }

  /** After a resize everyone is put where they were heading; nobody walks across a room that moved. */
  function resettle() {
    people = people.filter(person => person.host || person.seat !== null);
    for (const person of people) {
      if (person.host) {
        const [x, z] = hostSpot();
        Object.assign(person, { x, z, angle: person.restAngle, gait: 0, path: [] });
      } else if (person.seat !== null && person.seat < seats.length) {
        placeInSeat(person, person.seat);
      } else if (person.seat !== null) {
        seated[person.seat] = null;
        person.seat = null;
      }
    }
    people = people.filter(person => person.host || person.seat !== null);
  }

  function tick() {
    let busy = false;
    const u = view.unit;
    for (const person of [...people]) {
      const step = person.path[0];
      if (step === undefined) {
        person.gait = 0;
        continue;
      }
      busy = true;
      if (step === 'gone') {
        people = people.filter(other => other !== person);
      } else if (step === 'turn') {
        person.gait = 0;
        person.angle = turnToward(person.angle, person.restAngle, 0.45);
        if (Math.abs(Math.sin((person.angle - person.restAngle) / 2)) < 0.02) person.path.shift();
      } else if (step === 'sit') {
        const seat = seats[person.seat ?? 0];
        person.gait = 0;
        person.angle = turnToward(person.angle, seat.facing, 0.6);
        person.sitting = Math.min(1, person.sitting + STEP * 3);
        person.x = mix(person.x, seat.x, 0.6);
        person.z = mix(seat.approach, seat.z, ease(person.sitting));
        if (person.sitting === 1) {
          person.angle = seat.facing;
          person.path.shift();
        }
      } else if (step === 'stand') {
        person.sitting = Math.max(0, person.sitting - STEP * 3);
        if (!person.sitting) person.path.shift();
      } else {
        const dx = step[0] - person.x;
        const dz = step[1] - person.z;
        const distance = Math.hypot(dx, dz);
        const stride = WALK_SPEED * u * STEP;
        if (distance <= stride) {
          [person.x, person.z] = step;
          person.path.shift();
        } else {
          person.x += (dx / distance) * stride;
          person.z += (dz / distance) * stride;
          person.angle = turnToward(person.angle, Math.atan2(dx, -dz), 0.55);
        }
        person.gait = 1;
        person.phase += STEP * 9.5;
      }
    }
    clock += STEP;
    const due = timers.filter(timer => timer.at <= clock);
    timers = timers.filter(timer => timer.at > clock);
    due.forEach(timer => timer.run());
    return { busy, waiting: timers.length > 0 || due.length > 0 };
  }

  // ---------- one loop, asleep unless something is moving ----------

  function print() {
    if (!renderer) return;
    const shapes = new Shapes();
    for (const person of people) drawPerson(shapes, person, view.floor, view.unit);
    const frame: Frame = {
      view,
      sun,
      scroll: window.scrollY - rootTop,
      eyeY: eyeY(),
      caps: furniture.caps.concat(shapes.caps),
      boxes: furniture.boxes.concat(shapes.boxes),
      wall,
      wallVersion,
    };
    renderer.draw(frame);
    dirty = false;
  }

  function wake() {
    if (frameRequest || document.hidden || !visible || destroyed) return;
    lastFrame = 0;
    frameRequest = requestAnimationFrame(onFrame);
  }

  function onFrame(now: number) {
    frameRequest = 0;
    if (!visible || destroyed) return;
    const elapsed = Math.min(0.1, lastFrame ? (now - lastFrame) / 1000 : 0.016);
    lastFrame = now;
    let busy = false;

    const dx = sunTarget.x - sun.x;
    const dy = sunTarget.elevation - sun.elevation;
    if (Math.abs(dx) + Math.abs(dy) > 0.002) {
      const follow = 1 - Math.exp(-elapsed * 5.5);
      sun.x += dx * follow;
      sun.elevation += dy * follow;
      dirty = busy = true;
    }
    accumulated += elapsed;
    if (accumulated >= STEP) {
      accumulated %= STEP;
      const result = tick();
      dirty ||= result.busy;
      moving = result.busy || result.waiting;
    }
    busy ||= moving;
    if (dirty && (scrolled || now - lastPrint > MIN_PRINT_GAP)) {
      lastPrint = now;
      scrolled = false;
      print();
    }
    if (busy || dirty) frameRequest = requestAnimationFrame(onFrame);
  }

  // ---------- input ----------

  /** Bends the sun so light from the doorway lands near the pointer. */
  function reach(event: PointerEvent) {
    const x = view.width / 2 + (event.clientX - view.width / 2) * 0.72;
    sunTarget.x = clamp((doorway().x - x) / (view.floorDepth * 0.5), -0.45, 1.05);
    sunTarget.elevation = clamp(mix(0.95, 0.4, event.clientY / view.viewportHeight), 0.4, 0.95);
    wake();
  }

  function personAt(event: MouseEvent): Person | null {
    if (event.target instanceof Element && event.target.closest('a, button')) return null;
    const box = root.getBoundingClientRect();
    const pointerX = event.clientX - box.left;
    const pointerY = event.clientY - box.top;
    const eye = eyeY();
    let best: Person | null = null;
    let bestDistance = 1;
    for (const person of people) {
      if (person.seat === null || person.sitting < 0.9) continue;
      const w = (view.eyeDistance - person.z) / view.eyeDistance;
      const x = view.width / 2 + (person.x - view.width / 2) / w;
      const y = eye + (view.floor - view.unit * 0.85 - eye) / w;
      const distance = Math.max(
        Math.abs(pointerX - x) / ((view.unit * 0.3) / w),
        Math.abs(pointerY - y) / ((view.unit * 0.55) / w)
      );
      if (distance < bestDistance) {
        bestDistance = distance;
        best = person;
      }
    }
    return best;
  }

  function show(next: Renderer) {
    const previous = renderer;
    renderer = next;
    print();
    host.append(next.canvas);
    previous?.destroy();
  }

  function switchToFlat() {
    const flat = createFlat(INKS);
    if (flat) show(flat);
  }

  function switchToWebGL() {
    if (destroyed) return;
    let press: Renderer | null = null;
    try {
      press = createPress(INKS);
    } catch (error) {
      console.warn('The hall is using its 2D drawing:', error);
    }
    if (!press) return;
    press.canvas.addEventListener(
      'webglcontextlost',
      event => {
        event.preventDefault();
        if (!destroyed) switchToFlat();
      },
      { signal }
    );
    show(press);
    wake();
  }

  measure();
  populate();
  switchToFlat();
  if (renderer) root.dataset.printed = '';
  // Let the 2D drawing reach the screen before shaders compile.
  const upgrade = window.setTimeout(switchToWebGL, 50);

  let resizeTimer = 0;
  const resizeObserver = new ResizeObserver(() => {
    if (root.clientWidth === view.width && root.offsetHeight === view.height) return;
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measure();
      resettle();
      wake();
    }, 120);
  });
  resizeObserver.observe(root);

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      dirty = scrolled = true;
      wake();
    }
  });
  visibilityObserver.observe(root);

  window.addEventListener(
    'scroll',
    () => {
      dirty = scrolled = true;
      wake();
    },
    { signal, passive: true }
  );
  document.addEventListener(
    'visibilitychange',
    () => {
      dirty = true;
      wake();
    },
    { signal }
  );
  if (!still) {
    root.addEventListener('pointermove', reach, { signal, passive: true });
    root.addEventListener('pointerdown', reach, { signal, passive: true });
    root.addEventListener(
      'pointermove',
      event => {
        root.style.cursor = event.pointerType === 'mouse' && personAt(event) ? 'pointer' : '';
      },
      { signal, passive: true }
    );
    root.addEventListener(
      'click',
      event => {
        const person = personAt(event);
        if (!person) return;
        leave(person);
        moving = true;
        wake();
      },
      { signal }
    );
  }
  wake();

  return () => {
    destroyed = true;
    listeners.abort();
    clearTimeout(upgrade);
    clearTimeout(resizeTimer);
    cancelAnimationFrame(frameRequest);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    renderer?.destroy();
    delete root.dataset.printed;
    root.style.cursor = '';
  };
}
