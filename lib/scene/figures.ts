import { ease, mix } from './types';

type Vec = [number, number, number];

/** Everything solid in the room is a tapered capsule or a box. */
export class Shapes {
  caps: number[] = [];
  boxes: number[] = [];

  cap(from: Vec, r1: number, to: Vec, r2: number, material: number, id: number) {
    this.caps.push(...from, r1, ...to, r2, material, id);
  }

  box(center: Vec, turn: number, half: Vec, lean: number, material: number, id: number) {
    this.boxes.push(...center, turn, ...half, lean, material, id);
  }
}

export type Seat = {
  x: number;
  z: number;
  /** the direction a seated person faces: 0 is the back wall, PI is you */
  facing: number;
  /** z where someone stands before sitting down */
  approach: number;
};

export type Step = [x: number, z: number] | 'sit' | 'stand' | 'turn' | 'gone';

export type Person = {
  id: number;
  seed: number;
  x: number;
  z: number;
  angle: number;
  /** where a 'turn' step ends up */
  restAngle: number;
  phase: number;
  gait: number;
  sitting: number;
  path: Step[];
  seat: number | null;
  host: boolean;
  size: number;
};

/** Draws a person standing at (x, z). angle 0 faces the back wall; forward is (sin a, -cos a). */
export function drawPerson(shapes: Shapes, person: Person, floor: number, unit: number) {
  const u = unit * person.size;
  const material = person.host ? 1 : person.seed % 5 === 0 ? 2 : 0;
  const s = ease(person.sitting);
  const g = person.gait;
  const cos = Math.cos(person.angle);
  const sin = Math.sin(person.angle);
  const style = person.seed % 6;

  const at = (right: number, up: number, forward: number): Vec => [
    person.x + (cos * right + sin * forward) * u,
    floor - up * u,
    person.z + (sin * right - cos * forward) * u,
  ];
  const limb = (a: Vec, r1: number, b: Vec, r2: number, m = material) =>
    shapes.cap(a, r1 * u, b, r2 * u, m, person.id);

  const bob = g * Math.abs(Math.cos(person.phase)) * 0.035;
  const hip = mix(0.86, 0.52, s) + bob;
  const back = mix(0, -0.08, s);

  for (const side of [-1, 1]) {
    const swing = Math.sin(person.phase) * side * 0.44 * g;
    const bend = g * Math.max(0, Math.cos(person.phase) * side) * 0.9;
    const thigh = mix(swing, 1.5, s);
    const shin = mix(swing - bend, -0.05, s);
    const kneeUp = hip - Math.cos(thigh) * 0.43;
    const kneeForward = back + Math.sin(thigh) * 0.43;
    const ankleUp = kneeUp - Math.cos(shin) * 0.42;
    const ankleForward = kneeForward + Math.sin(shin) * 0.42;
    const knee = at(side * 0.1, kneeUp, kneeForward);
    limb(at(side * 0.09, hip, back), 0.108, knee, 0.086);
    limb(knee, 0.084, at(side * 0.1, ankleUp, ankleForward), 0.07);
    limb(
      at(side * 0.1, ankleUp - 0.03, ankleForward - 0.02),
      0.06,
      at(side * 0.1, ankleUp - 0.035, ankleForward + 0.16),
      0.052
    );

    // seated arms reach forward to a keyboard
    const upper = mix(-swing * 0.9, 0.62, s);
    const fore = mix(-swing * 0.9 + 0.35 * g + 0.1, 1.45, s);
    const shoulderUp = hip + 0.42;
    const elbowUp = shoulderUp - Math.cos(upper) * 0.27;
    const elbowForward = back + 0.01 + Math.sin(upper) * 0.27;
    const elbow = at(side * mix(0.2, 0.235, s), elbowUp, elbowForward);
    limb(at(side * 0.155, shoulderUp, back + 0.01), 0.105, elbow, 0.082);
    limb(
      elbow,
      0.074,
      at(
        side * mix(0.205, 0.1, s),
        elbowUp - Math.cos(fore) * 0.25,
        elbowForward + Math.sin(fore) * 0.25
      ),
      0.055
    );
  }

  for (const x of [-0.05, 0.05]) {
    limb(at(x, hip + 0.03, back), 0.15, at(x, hip + 0.36, back + 0.01), 0.165);
  }
  limb(at(-0.1, hip + 0.42, back), 0.115, at(0.1, hip + 0.42, back), 0.115);
  limb(at(0, hip + 0.44, back - 0.01), 0.125, at(0, hip + 0.58, back + 0.01), 0.075);

  const head = hip + 0.69;
  limb(at(0, head - 0.03, back + 0.03), 0.112, at(0, head + 0.035, back + 0.02), 0.13);
  const hairMaterial = person.host || style % 2 ? 3 : material;
  const hair = (a: Vec, r1: number, b: Vec, r2: number) => limb(a, r1, b, r2, hairMaterial);

  if (person.host) {
    // short locs: a rounded crown with uneven ends, open at the face
    hair(at(0, head + 0.07, back - 0.025), 0.14, at(0, head + 0.1, back - 0.01), 0.128);
    for (let i = 0; i < 11; i++) {
      const turn = -2.1 + (i / 10) * 4.2;
      const x = Math.sin(turn);
      const f = -Math.cos(turn);
      const end = i % 3 === 0 ? -0.09 : i % 3 === 1 ? -0.03 : 0.0;
      hair(
        at(x * 0.09, head + 0.13, back + f * 0.08),
        0.04,
        at(x * 0.145, head + end, back + f * 0.12),
        0.026
      );
    }
  } else if (style === 0) {
    limb(at(0, hip + 0.5, back - 0.1), 0.1, at(0, hip + 0.58, back - 0.06), 0.09);
    hair(at(0, head + 0.02, back - 0.02), 0.148, at(0, head + 0.06, back), 0.142);
  } else if (style === 1) {
    hair(at(0, head + 0.05, back - 0.015), 0.142, at(0, head - 0.24, back - 0.07), 0.115);
  } else if (style === 2) {
    hair(at(0, head + 0.05, back - 0.01), 0.14, at(0, head + 0.06, back), 0.136);
    hair(at(0, head + 0.2, back - 0.06), 0.06, at(0, head + 0.22, back - 0.06), 0.06);
  } else if (style === 3) {
    hair(at(0, head + 0.07, back), 0.137, at(0, head + 0.09, back), 0.128);
    hair(at(0, head + 0.06, back + 0.1), 0.05, at(0, head + 0.05, back + 0.2), 0.045);
  } else if (style === 4) {
    for (const [x, y] of [
      [-0.08, 0.06],
      [0.08, 0.06],
      [0, 0.13],
      [0, 0.02],
      [-0.05, 0.12],
      [0.06, 0.12],
    ]) {
      hair(at(x, head + y, back - 0.03), 0.075, at(x, head + y, back - 0.02), 0.075);
    }
  } else {
    hair(at(0, head + 0.05, back - 0.02), 0.14, at(0, head + 0.08, back + 0.02), 0.133);
  }

  if (person.seed % 3 === 1 && !person.host) {
    limb(at(0, hip + 0.12, back - 0.2), 0.12, at(0, hip + 0.36, back - 0.19), 0.115);
  }
}

export function drawStool(shapes: Shapes, seat: Seat, floor: number, u: number, id: number) {
  const { x, z } = seat;
  const top = floor - 0.42 * u;
  shapes.cap([x, top, z], 0.17 * u, [x, top + 0.02 * u, z], 0.17 * u, 0, id);
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      shapes.cap(
        [x + a * 0.1 * u, top, z + b * 0.1 * u],
        0.018 * u,
        [x + a * 0.17 * u, floor, z + b * 0.17 * u],
        0.015 * u,
        3,
        id
      );
    }
  }
}

export function drawTable(
  shapes: Shapes,
  x: number,
  z: number,
  halfWidth: number,
  floor: number,
  u: number,
  id: number
) {
  const top = floor - 0.74 * u;
  shapes.box([x, top, z], 0, [halfWidth, 0.03 * u, 0.4 * u], 0, 0, id);
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      const legX = x + a * (halfWidth - 0.12 * u);
      const legZ = z + b * 0.32 * u;
      shapes.cap([legX, top, legZ], 0.024 * u, [legX, floor, legZ], 0.02 * u, 3, id);
    }
  }
}

/** toward is the z direction of the person using it: 1 is nearer to you, -1 nearer the wall. */
export function drawLaptop(
  shapes: Shapes,
  x: number,
  tableZ: number,
  toward: 1 | -1,
  floor: number,
  u: number,
  id: number
) {
  const y = floor - 0.79 * u;
  const z = tableZ + toward * 0.17 * u;
  const lid = z - toward * 0.13 * u;
  shapes.box([x, y, z], 0, [0.19 * u, 0.01 * u, 0.12 * u], 0, 2, id);
  shapes.box([x, y - 0.13 * u, lid], 0, [0.19 * u, 0.125 * u, 0.008 * u], 0, 3, id);
  shapes.box(
    [x, y - 0.13 * u, lid + toward * 0.012 * u],
    0,
    [0.17 * u, 0.105 * u, 0.006 * u],
    0,
    5,
    id + 1
  );
}

export function drawPlant(shapes: Shapes, x: number, z: number, floor: number, u: number) {
  shapes.cap([x, floor - 0.14 * u, z], 0.15 * u, [x, floor - 0.34 * u, z], 0.19 * u, 2, 80);
  for (let i = 0; i < 11; i++) {
    const turn = i * 2.4;
    const reach = (0.28 + (i % 4) * 0.09) * u;
    const height = (0.85 + ((i * 5) % 7) * 0.13) * u;
    const tip: Vec = [x + Math.cos(turn) * reach, floor - height, z + Math.sin(turn) * reach * 0.6];
    const stem: Vec = [x + Math.cos(turn) * reach * 0.45, floor - height * 0.8, z];
    shapes.cap([x, floor - 0.4 * u, z], 0.012 * u, stem, 0.014 * u, 3, 81 + i);
    shapes.cap(stem, 0.035 * u, tip, 0.075 * u, 0, 81 + i);
  }
}
