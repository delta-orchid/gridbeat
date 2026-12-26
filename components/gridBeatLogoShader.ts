export const GRIDBEAT_LOGO_WGSL = /* wgsl */ `
struct Uniforms {
  resolution : vec2<f32>,
  time       : f32,
  audioLevel : f32,
  hover      : f32,
  _pad0      : f32,
  _pad1      : f32,
  _pad2      : f32,
};

@group(0) @binding(0) var<uniform> u : Uniforms;

struct VertexOut {
  @builtin(position) position : vec4<f32>,
  @location(0) uv : vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) idx : u32) -> VertexOut {
  var positions = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0),
  );
  let pos = positions[idx];
  var out : VertexOut;
  out.position = vec4<f32>(pos, 0.0, 1.0);
  out.uv = pos;
  return out;
}

// Pointy-top, flat-side regular hexagon SDF (Inigo Quilez), with rounded corners.
fn sdRoundedHexagon(p_in : vec2<f32>, r : f32, cornerRadius : f32) -> f32 {
  let k = vec3<f32>(-0.866025404, 0.5, 0.577350269);
  var p = abs(p_in.yx);
  p = p - 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p = p - vec2<f32>(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y) - cornerRadius;
}

fn sdSegment(p : vec2<f32>, a : vec2<f32>, b : vec2<f32>) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

fn sdGridBeatG(p : vec2<f32>) -> f32 {
  // Open octagonal "G" path matching the reference mark.
  let v0 = vec2<f32>( 0.40,  0.27); // top-right open tip
  let v1 = vec2<f32>( 0.21,  0.46); // top-right corner
  let v2 = vec2<f32>(-0.21,  0.46); // top-left corner
  let v3 = vec2<f32>(-0.44,  0.23); // left-upper corner
  let v4 = vec2<f32>(-0.44, -0.23); // left-lower corner
  let v5 = vec2<f32>(-0.21, -0.46); // bottom-left corner
  let v6 = vec2<f32>( 0.21, -0.46); // bottom-right corner
  let v7 = vec2<f32>( 0.44, -0.23); // right-lower corner
  let v8 = vec2<f32>( 0.44,  0.00); // right-middle corner
  let v9 = vec2<f32>( 0.11,  0.00); // crossbar meets center node collar

  var d = sdSegment(p, v0, v1);
  d = min(d, sdSegment(p, v1, v2));
  d = min(d, sdSegment(p, v2, v3));
  d = min(d, sdSegment(p, v3, v4));
  d = min(d, sdSegment(p, v4, v5));
  d = min(d, sdSegment(p, v5, v6));
  d = min(d, sdSegment(p, v6, v7));
  d = min(d, sdSegment(p, v7, v8));
  d = min(d, sdSegment(p, v8, v9));
  return d;
}

fn glyphGradient(p : vec2<f32>, time : f32, audio : f32) -> vec3<f32> {
  let cyan   = vec3<f32>(0.00, 0.94, 1.00); // #00F0FF
  let blue   = vec3<f32>(0.00, 0.50, 1.00); // #0080FF
  let purple = vec3<f32>(0.62, 0.28, 1.00); // #9E47FF

  // Smooth animated sweep along the G + audio shimmer.
  let drift = sin(time * 1.35) * 0.20 + audio * 0.14;
  let diag = clamp((p.x * 0.65 - p.y * 0.85) * 0.72 + 0.52 + drift, 0.0, 1.0);
  let leftness = clamp((-p.x + 0.20) * 1.15, 0.0, 1.0);

  let topToBottom = mix(cyan, purple, smoothstep(0.08, 0.86, diag));
  let withBlue = mix(topToBottom, blue, leftness * smoothstep(0.05, 0.65, 0.45 - p.y));

  // Subtle traveling light wave around the glyph so idle animation is clearly alive.
  let angle = atan2(p.y, p.x);
  let wave = 0.5 + 0.5 * sin(angle * 2.0 - time * 2.1);
  return mix(withBlue, vec3<f32>(0.40, 0.96, 1.00), wave * (0.14 + audio * 0.28));
}

@fragment
fn fs_main(in : VertexOut) -> @location(0) vec4<f32> {
  let aspect = u.resolution.x / max(u.resolution.y, 1.0);
  let p = vec2<f32>(in.uv.x * aspect, in.uv.y);

  // Pixel size in UV space for crisp resolution-independent anti-aliasing.
  let px = 2.0 / max(min(u.resolution.x, u.resolution.y), 1.0);

  let breath = 0.5 + 0.5 * sin(u.time * 2.1);
  let energy = clamp(u.audioLevel * 1.85 + u.hover * 0.55 + breath * 0.32, 0.0, 2.2);

  // Subtle scale pulse on audio beats.
  let scale = 1.0 - u.audioLevel * 0.045;
  let ps = p * scale;

  // 1. Rounded hexagon badge.
  let dHex = sdRoundedHexagon(ps, 0.71, 0.105);
  let hexAlpha = 1.0 - smoothstep(-px * 0.9, px * 0.9, dHex);

  // Subtle dark navy fill with a soft center glow behind the "G".
  let navyOuter = vec3<f32>(0.068, 0.092, 0.132);
  let navyInner = vec3<f32>(0.098, 0.132, 0.192);
  let radial = clamp(1.0 - length(ps) * 0.85, 0.0, 1.0);
  var color = mix(navyOuter, navyInner, radial * (0.75 + u.audioLevel * 0.6));

  // 2. Thin slate hexagon border (brightens on hover / audio pulse).
  let borderDist = abs(dHex + 0.022) - 0.017;
  let borderMask = 1.0 - smoothstep(-px, px, borderDist);
  let borderBase = vec3<f32>(0.22, 0.27, 0.35);
  let borderPulseColor = mix(vec3<f32>(0.36, 0.56, 0.78), vec3<f32>(0.15, 0.85, 1.00), u.audioLevel);
  let borderLit = mix(borderBase, borderPulseColor, clamp(u.hover * 0.55 + u.audioLevel * 0.95 + breath * 0.18, 0.0, 1.0));
  color = mix(color, borderLit, borderMask * 0.95);

  // 3. Octagonal "G" + center node collar ring.
  let nodeCenter = vec2<f32>(-0.02, 0.0);
  let dNodeDist = length(ps - nodeCenter);
  let dCollar = dNodeDist - (0.135 + u.audioLevel * 0.018);
  let strokeWidth = 0.048 + u.audioLevel * 0.008;
  let dStrokeRaw = sdGridBeatG(ps) - strokeWidth;
  let dGlyph = min(dStrokeRaw, dCollar);

  // Multi-layer glow clipped inside the hexagon.
  let glowColor = glyphGradient(ps, u.time, u.audioLevel);
  let haloRadius = 0.095 + energy * 0.055;
  let softHalo = exp(-max(dGlyph, 0.0) / haloRadius) * (0.28 + energy * 0.28);
  let innerBloom = exp(-max(dGlyph, 0.0) / (0.032 + energy * 0.018)) * (0.48 + energy * 0.30);

  // Extra violet bloom right around the node collar.
  let collarGlow = exp(-max(dCollar, 0.0) / (0.075 + energy * 0.04)) * (0.35 + energy * 0.30);
  color += glowColor * (softHalo + innerBloom);
  color += vec3<f32>(0.58, 0.28, 1.00) * collarGlow * 0.6;

  // Solid sharp body of the "G" + violet collar ring.
  let glyphMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dGlyph);
  let collarBodyMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dCollar);
  let collarColor = vec3<f32>(0.54, 0.28, 0.98);
  let bodyColor = mix(glowColor, collarColor, collarBodyMask * 0.82);
  let boostedBody = bodyColor * (1.02 + energy * 0.22);
  color = mix(color, boostedBody, glyphMask);

  // 4. Center bright cyan node core.
  let coreRadius = 0.068 + u.audioLevel * 0.022 + u.hover * 0.006 + breath * 0.005;
  let dCore = dNodeDist - coreRadius;
  let coreMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dCore);
  let coreGlow = exp(-max(dCore, 0.0) / (0.045 + energy * 0.028)) * (0.35 + energy * 0.34);
  let coreColor = mix(vec3<f32>(0.00, 0.95, 1.00), vec3<f32>(0.85, 1.00, 1.00), clamp(energy * 0.35, 0.0, 0.72));
  color += vec3<f32>(0.00, 0.92, 1.00) * coreGlow;
  color = mix(color, coreColor, coreMask);

  // Clamp and output premultiplied alpha so outside the hexagon is completely transparent.
  color = clamp(color, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(color * hexAlpha, hexAlpha);
}
`;

// Matching GLSL ES 1.00 shaders for WebGL fallback (e.g. non-HTTPS LAN origins like http://10.0.0.2
// or browsers where WebGPU is disabled).
export const GRIDBEAT_LOGO_GLSL_VERT = /* glsl */ `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const GRIDBEAT_LOGO_GLSL_FRAG = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uAudioLevel;
uniform float uHover;

float sdRoundedHexagon(vec2 pIn, float r, float cornerRadius) {
  vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  vec2 p = abs(pIn.yx);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y) - cornerRadius;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdGridBeatG(vec2 p) {
  vec2 v0 = vec2( 0.40,  0.27);
  vec2 v1 = vec2( 0.21,  0.46);
  vec2 v2 = vec2(-0.21,  0.46);
  vec2 v3 = vec2(-0.44,  0.23);
  vec2 v4 = vec2(-0.44, -0.23);
  vec2 v5 = vec2(-0.21, -0.46);
  vec2 v6 = vec2( 0.21, -0.46);
  vec2 v7 = vec2( 0.44, -0.23);
  vec2 v8 = vec2( 0.44,  0.00);
  vec2 v9 = vec2( 0.11,  0.00);

  float d = sdSegment(p, v0, v1);
  d = min(d, sdSegment(p, v1, v2));
  d = min(d, sdSegment(p, v2, v3));
  d = min(d, sdSegment(p, v3, v4));
  d = min(d, sdSegment(p, v4, v5));
  d = min(d, sdSegment(p, v5, v6));
  d = min(d, sdSegment(p, v6, v7));
  d = min(d, sdSegment(p, v7, v8));
  d = min(d, sdSegment(p, v8, v9));
  return d;
}

vec3 glyphGradient(vec2 p, float time, float audio) {
  vec3 cyan   = vec3(0.00, 0.94, 1.00);
  vec3 blue   = vec3(0.00, 0.50, 1.00);
  vec3 purple = vec3(0.62, 0.28, 1.00);

  float drift = sin(time * 1.35) * 0.20 + audio * 0.14;
  float diag = clamp((p.x * 0.65 - p.y * 0.85) * 0.72 + 0.52 + drift, 0.0, 1.0);
  float leftness = clamp((-p.x + 0.20) * 1.15, 0.0, 1.0);

  vec3 topToBottom = mix(cyan, purple, smoothstep(0.08, 0.86, diag));
  vec3 withBlue = mix(topToBottom, blue, leftness * smoothstep(0.05, 0.65, 0.45 - p.y));

  float angle = atan(p.y, p.x);
  float wave = 0.5 + 0.5 * sin(angle * 2.0 - time * 2.1);
  return mix(withBlue, vec3(0.40, 0.96, 1.00), wave * (0.14 + audio * 0.28));
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vec2(vUv.x * aspect, vUv.y);
  float px = 2.0 / max(min(uResolution.x, uResolution.y), 1.0);

  float breath = 0.5 + 0.5 * sin(uTime * 2.1);
  float energy = clamp(uAudioLevel * 1.85 + uHover * 0.55 + breath * 0.32, 0.0, 2.2);

  float scale = 1.0 - uAudioLevel * 0.045;
  vec2 ps = p * scale;

  float dHex = sdRoundedHexagon(ps, 0.71, 0.105);
  float hexAlpha = 1.0 - smoothstep(-px * 0.9, px * 0.9, dHex);

  vec3 navyOuter = vec3(0.068, 0.092, 0.132);
  vec3 navyInner = vec3(0.098, 0.132, 0.192);
  float radial = clamp(1.0 - length(ps) * 0.85, 0.0, 1.0);
  vec3 color = mix(navyOuter, navyInner, radial * (0.75 + uAudioLevel * 0.6));

  float borderDist = abs(dHex + 0.022) - 0.017;
  float borderMask = 1.0 - smoothstep(-px, px, borderDist);
  vec3 borderBase = vec3(0.22, 0.27, 0.35);
  vec3 borderPulseColor = mix(vec3(0.36, 0.56, 0.78), vec3(0.15, 0.85, 1.00), uAudioLevel);
  vec3 borderLit = mix(borderBase, borderPulseColor, clamp(uHover * 0.55 + uAudioLevel * 0.95 + breath * 0.18, 0.0, 1.0));
  color = mix(color, borderLit, borderMask * 0.95);

  vec2 nodeCenter = vec2(-0.02, 0.0);
  float dNodeDist = length(ps - nodeCenter);
  float dCollar = dNodeDist - (0.135 + uAudioLevel * 0.018);
  float strokeWidth = 0.048 + uAudioLevel * 0.008;
  float dStrokeRaw = sdGridBeatG(ps) - strokeWidth;
  float dGlyph = min(dStrokeRaw, dCollar);

  vec3 glowColor = glyphGradient(ps, uTime, uAudioLevel);
  float haloRadius = 0.095 + energy * 0.055;
  float softHalo = exp(-max(dGlyph, 0.0) / haloRadius) * (0.28 + energy * 0.28);
  float innerBloom = exp(-max(dGlyph, 0.0) / (0.032 + energy * 0.018)) * (0.48 + energy * 0.30);

  float collarGlow = exp(-max(dCollar, 0.0) / (0.075 + energy * 0.04)) * (0.35 + energy * 0.30);
  color += glowColor * (softHalo + innerBloom);
  color += vec3(0.58, 0.28, 1.00) * collarGlow * 0.6;

  float glyphMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dGlyph);
  float collarBodyMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dCollar);
  vec3 collarColor = vec3(0.54, 0.28, 0.98);
  vec3 bodyColor = mix(glowColor, collarColor, collarBodyMask * 0.82);
  vec3 boostedBody = bodyColor * (1.02 + energy * 0.22);
  color = mix(color, boostedBody, glyphMask);

  float coreRadius = 0.068 + uAudioLevel * 0.022 + uHover * 0.006 + breath * 0.005;
  float dCore = dNodeDist - coreRadius;
  float coreMask = 1.0 - smoothstep(-px * 0.85, px * 0.85, dCore);
  float coreGlow = exp(-max(dCore, 0.0) / (0.045 + energy * 0.028)) * (0.35 + energy * 0.34);
  vec3 coreColor = mix(vec3(0.00, 0.95, 1.00), vec3(0.85, 1.00, 1.00), clamp(energy * 0.35, 0.0, 0.72));
  color += vec3(0.00, 0.92, 1.00) * coreGlow;
  color = mix(color, coreColor, coreMask);

  color = clamp(color, vec3(0.0), vec3(1.0));
  gl_FragColor = vec4(color * hexAlpha, hexAlpha);
}
`;
