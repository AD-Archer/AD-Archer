import { BLUE_NOISE } from './blue-noise';
import { FS_G, FS_NONE, FS_PRINT, VS_BOX, VS_CAP, VS_FULL } from './shaders';
import { sizeCanvas, visibleRows, type Frame, type Inks, type Renderer } from './types';

const SHADOW_SIZE = 1024;
const MAX_OPENINGS = 8;
const MAX_ROOMS = 3;
const FLOATS_PER_INSTANCE = 10;
const NOWHERE = 1e6;

type Program = { id: WebGLProgram; at: (name: string) => WebGLUniformLocation | null };
type Mesh = { vao: WebGLVertexArrayObject; instances: WebGLBuffer; indices: number; count: number };

function capsuleGeometry() {
  // Two hemispheres; w picks which end of the capsule a vertex belongs to.
  const around = 12;
  const rings = 9;
  const half = Math.floor(rings / 2);
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let j = 0; j <= rings; j++) {
    const far = j > rings / 2 ? 1 : 0;
    const latitude = ((far ? j - Math.ceil(rings / 2) : j - half) / half) * (Math.PI / 2);
    for (let i = 0; i <= around; i++) {
      const longitude = (i / around) * Math.PI * 2;
      vertices.push(
        Math.cos(latitude) * Math.cos(longitude),
        Math.sin(latitude),
        Math.cos(latitude) * Math.sin(longitude),
        far
      );
      if (j < rings && i < around) {
        const a = j * (around + 1) + i;
        const b = a + around + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  return { vertices, indices };
}

function boxGeometry() {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (const axis of [0, 1, 2]) {
    for (const side of [-1, 1]) {
      const first = vertices.length / 6;
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        const position = [0, 0, 0];
        const normal = [0, 0, 0];
        position[axis] = side;
        position[(axis + 1) % 3] = a;
        position[(axis + 2) % 3] = b;
        normal[axis] = side;
        vertices.push(...position, ...normal);
      }
      indices.push(first, first + 1, first + 2, first, first + 2, first + 3);
    }
  }
  return { vertices, indices };
}

/** The WebGL2 renderer: shadow map, then normals and depth, then one pass that prints the light as ink. */
export function createPress(inks: Inks): Renderer | null {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const gl = context;

  const program = (vertex: string, fragment: string): Program => {
    const id = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Could not create shader');
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed to compile');
      }
      gl.attachShader(id, shader);
    }
    gl.linkProgram(id);
    if (!gl.getProgramParameter(id, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(id) ?? 'Program failed to link');
    }
    const locations = new Map<string, WebGLUniformLocation | null>();
    return {
      id,
      at: name => {
        if (!locations.has(name)) locations.set(name, gl.getUniformLocation(id, name));
        return locations.get(name) ?? null;
      },
    };
  };

  const mesh = (vertices: number[], indices: number[], withNormals: boolean): Mesh => {
    const stride = withNormals ? 24 : 16;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, withNormals ? 3 : 4, gl.FLOAT, false, stride, 0);
    if (withNormals) {
      gl.enableVertexAttribArray(4);
      gl.vertexAttribPointer(4, 3, gl.FLOAT, false, stride, 12);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    const instances = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    for (const [location, size, offset] of [
      [1, 4, 0],
      [2, 4, 16],
      [3, 2, 32],
    ]) {
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, FLOATS_PER_INSTANCE * 4, offset);
      gl.vertexAttribDivisor(location, 1);
    }
    gl.bindVertexArray(null);
    return { vao, instances, indices: indices.length, count: 0 };
  };

  const texture = (unit: number) => {
    const id = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, id);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return id;
  };

  const depthTexture = (width: number, height: number) =>
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.DEPTH_COMPONENT24,
      width,
      height,
      0,
      gl.DEPTH_COMPONENT,
      gl.UNSIGNED_INT,
      null
    );

  const capScene = program(VS_CAP, FS_G);
  const capShadow = program(VS_CAP, FS_NONE);
  const boxScene = program(VS_BOX, FS_G);
  const boxShadow = program(VS_BOX, FS_NONE);
  const print = program(VS_FULL, FS_PRINT);

  const capsule = capsuleGeometry();
  const cube = boxGeometry();
  const capMesh = mesh(capsule.vertices, capsule.indices, false);
  const boxMesh = mesh(cube.vertices, cube.indices, true);
  const empty = gl.createVertexArray();

  const normals = texture(0);
  const depth = texture(1);
  texture(2); // the painted wall
  texture(3); // blue noise
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.R8,
    64,
    64,
    0,
    gl.RED,
    gl.UNSIGNED_BYTE,
    Uint8Array.from(atob(BLUE_NOISE), character => character.charCodeAt(0))
  );
  const shadow = texture(4);
  depthTexture(SHADOW_SIZE, SHADOW_SIZE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const shadowTarget = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowTarget);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadow, 0);
  gl.drawBuffers([gl.NONE]);
  const sceneTarget = gl.createFramebuffer();

  let targetWidth = 0;
  let targetHeight = 0;
  let wallVersion = -1;

  const load = (target: Mesh, data: number[]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, target.instances);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
    target.count = data.length / FLOATS_PER_INSTANCE;
  };

  const draw = (frame: Frame) => {
    if (gl.isContextLost()) return;
    const { view, sun } = frame;
    const [first, last] = visibleRows(frame);
    const rows = last - first;
    sizeCanvas(canvas, view);

    if (targetWidth !== view.cols || targetHeight < rows) {
      targetWidth = view.cols;
      targetHeight = Math.max(rows, Math.ceil((view.viewportHeight * 1.5) / view.dot));
      gl.activeTexture(gl.TEXTURE0);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA8,
        targetWidth,
        targetHeight,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null
      );
      gl.activeTexture(gl.TEXTURE1);
      depthTexture(targetWidth, targetHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneTarget);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, normals, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
    }
    if (wallVersion !== frame.wallVersion) {
      wallVersion = frame.wallVersion;
      gl.activeTexture(gl.TEXTURE2);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.wall);
    }
    load(capMesh, frame.caps);
    load(boxMesh, frame.boxes);

    const eye = [view.width / 2, frame.eyeY, view.eyeDistance];
    const top = first * view.dot;
    const bottom = last * view.dot;
    const page = [0, top, view.cols * view.dot, bottom];
    const shadowArea = [
      -view.unit * 3,
      top - view.floorDepth * sun.elevation - 40,
      view.width + view.unit * 3,
      bottom + 40,
    ];

    const drawScene = (caps: Program, boxes: Program, shadowPass: number) => {
      for (const [target, shape] of [
        [caps, capMesh],
        [boxes, boxMesh],
      ] as const) {
        if (!shape.count) continue;
        gl.useProgram(target.id);
        gl.uniform4fv(target.at('uG'), page);
        gl.uniform3fv(target.at('uE'), eye);
        gl.uniform2f(target.at('uSun'), sun.x, sun.elevation);
        gl.uniform4fv(target.at('uS'), shadowArea);
        gl.uniform1f(target.at('uShadowPass'), shadowPass);
        gl.bindVertexArray(shape.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, shape.indices, gl.UNSIGNED_SHORT, 0, shape.count);
      }
    };

    gl.enable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowTarget);
    gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    drawScene(capShadow, boxShadow, 1);

    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneTarget);
    gl.viewport(0, 0, view.cols, rows);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    drawScene(capScene, boxScene, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.DEPTH_TEST);
    const offset = view.rows - last;
    gl.viewport(0, offset, view.cols, rows);
    gl.useProgram(print.id);

    const openings = new Float32Array(MAX_OPENINGS * 4);
    const panes = new Float32Array(MAX_OPENINGS * 3);
    view.openings.slice(0, MAX_OPENINGS).forEach((opening, i) => {
      openings.set(opening.rect, i * 4);
      panes.set([opening.cols, opening.rows, 1], i * 3);
    });
    // ceiling at the wall, ceiling at the front, floor
    const rooms = new Float32Array(MAX_ROOMS * 3).fill(NOWHERE);
    rooms.set([-2000, -2000, view.floor]);

    gl.uniform3fv(print.at('uE'), eye);
    gl.uniform2f(print.at('uSun'), sun.x, sun.elevation);
    gl.uniform4fv(print.at('uS'), shadowArea);
    gl.uniform1f(print.at('uP'), view.dot);
    gl.uniform1f(print.at('uZf'), view.floorDepth);
    gl.uniform1f(print.at('uU'), view.unit);
    gl.uniform1f(print.at('uMix'), 1);
    gl.uniform1i(print.at('uCH'), view.rows);
    gl.uniform1i(print.at('uY0'), offset);
    gl.uniform4fv(print.at('uO'), openings);
    gl.uniform3fv(print.at('uGr'), panes);
    gl.uniform3fv(print.at('uR'), rooms);
    gl.uniform1f(print.at('uPJ'), 0);
    gl.uniform3fv(print.at('uK'), inks.flat());
    ['uGb', 'uGd', 'uPaint', 'uBN', 'uSh'].forEach((name, unit) =>
      gl.uniform1i(print.at(name), unit)
    );
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    canvas,
    draw,
    destroy: () => {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    },
  };
}
