// ============================================================================
// GLSL-like Vector Types for Fragment Shader Simulator
// ============================================================================

// --- Interfaces ---

export interface vec2 {
    x: number; y: number;
    r: number; g: number;
}

export interface vec3 {
    x: number; y: number; z: number;
    r: number; g: number; b: number;
}

export interface vec4 {
    x: number; y: number; z: number; w: number;
    r: number; g: number; b: number; a: number;
}

// --- Vector Functions ---

export function vec2(x: number = 0, y: number = x): vec2 {
    return { x, y, r: x, g: y };
}

export function vec3(x: number = 0, y: number = x, z: number = x): vec3 {
    return { x, y, z, r: x, g: y, b: z };
}

export function vec4(x: number = 0, y: number = x, z: number = x, w: number = x): vec4 {
    return { x, y, z, w, r: x, g: y, b: z, a: w };
}

// --- Vector Math Functions ---

type Vec = vec2 | vec3 | vec4;

export function add(a: vec2, b: vec2): vec2;
export function add(a: vec3, b: vec3): vec3;
export function add(a: vec4, b: vec4): vec4;
export function add(a: Vec, b: Vec): Vec {
    if ('w' in a && 'w' in b) return vec4(a.x + b.x, a.y + b.y, a.z + b.z, a.w + b.w);
    if ('z' in a && 'z' in b) return vec3(a.x + b.x, a.y + b.y, a.z + b.z);
    return vec2(a.x + b.x, a.y + b.y);
}

export function sub(a: vec2, b: vec2): vec2;
export function sub(a: vec3, b: vec3): vec3;
export function sub(a: vec4, b: vec4): vec4;
export function sub(a: Vec, b: Vec): Vec {
    if ('w' in a && 'w' in b) return vec4(a.x - b.x, a.y - b.y, a.z - b.z, a.w - b.w);
    if ('z' in a && 'z' in b) return vec3(a.x - b.x, a.y - b.y, a.z - b.z);
    return vec2(a.x - b.x, a.y - b.y);
}

export function mul(a: vec2, b: vec2 | number): vec2;
export function mul(a: vec3, b: vec3 | number): vec3;
export function mul(a: vec4, b: vec4 | number): vec4;
export function mul(a: Vec, b: Vec | number): Vec {
    if (typeof b === 'number') {
        if ('w' in a) return vec4(a.x * b, a.y * b, a.z * b, a.w * b);
        if ('z' in a) return vec3(a.x * b, a.y * b, a.z * b);
        return vec2(a.x * b, a.y * b);
    }
    if ('w' in a && 'w' in b) return vec4(a.x * b.x, a.y * b.y, a.z * b.z, a.w * b.w);
    if ('z' in a && 'z' in b) return vec3(a.x * b.x, a.y * b.y, a.z * b.z);
    return vec2(a.x * b.x, a.y * b.y);
}

export function div(a: vec2, b: vec2 | number): vec2;
export function div(a: vec3, b: vec3 | number): vec3;
export function div(a: vec4, b: vec4 | number): vec4;
export function div(a: Vec, b: Vec | number): Vec {
    if (typeof b === 'number') {
        if ('w' in a) return vec4(a.x / b, a.y / b, a.z / b, a.w / b);
        if ('z' in a) return vec3(a.x / b, a.y / b, a.z / b);
        return vec2(a.x / b, a.y / b);
    }
    if ('w' in a && 'w' in b) return vec4(a.x / b.x, a.y / b.y, a.z / b.z, a.w / b.w);
    if ('z' in a && 'z' in b) return vec3(a.x / b.x, a.y / b.y, a.z / b.z);
    return vec2(a.x / b.x, a.y / b.y);
}

export function dot(a: vec2, b: vec2): number;
export function dot(a: vec3, b: vec3): number;
export function dot(a: vec4, b: vec4): number;
export function dot(a: Vec, b: Vec): number {
    if ('w' in a && 'w' in b) return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
    if ('z' in a && 'z' in b) return a.x * b.x + a.y * b.y + a.z * b.z;
    return a.x * b.x + a.y * b.y;
}

export function cross(a: vec3, b: vec3): vec3 {
    return vec3(
        a.y * b.z - a.z * b.y,
        a.z * b.x - a.x * b.z,
        a.x * b.y - a.y * b.x
    );
}

export function length(v: vec2): number;
export function length(v: vec3): number;
export function length(v: vec4): number;
export function length(v: Vec): number {
    return Math.sqrt(dot(v as vec2, v as vec2));
}

export function distance(a: vec2, b: vec2): number;
export function distance(a: vec3, b: vec3): number;
export function distance(a: vec4, b: vec4): number;
export function distance(a: Vec, b: Vec): number {
    return length(sub(a as vec2, b as vec2));
}

export function normalize(v: vec2): vec2;
export function normalize(v: vec3): vec3;
export function normalize(v: vec4): vec4;
export function normalize(v: Vec): Vec {
    const len = length(v as vec2);
    return len > 0 ? div(v as vec2, len) : v;
}

export function mix(a: number, b: number, t: number): number;
export function mix(a: vec2, b: vec2, t: number): vec2;
export function mix(a: vec3, b: vec3, t: number): vec3;
export function mix(a: vec4, b: vec4, t: number): vec4;
export function mix(a: Vec | number, b: Vec | number, t: number): Vec | number {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
    if (typeof a === 'object' && typeof b === 'object') {
        if ('w' in a && 'w' in b) return vec4(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t, a.w + (b.w - a.w) * t);
        if ('z' in a && 'z' in b) return vec3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
        return vec2(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
    }
    return 0;
}

export function clamp(x: number, min: number, max: number): number;
export function clamp(x: vec2, min: vec2, max: vec2): vec2;
export function clamp(x: vec3, min: vec3, max: vec3): vec3;
export function clamp(x: vec4, min: vec4, max: vec4): vec4;
export function clamp(x: Vec | number, min: Vec | number, max: Vec | number): Vec | number {
    if (typeof x === 'number' && typeof min === 'number' && typeof max === 'number') {
        return Math.max(min, Math.min(max, x));
    }
    if (typeof x === 'object' && typeof min === 'object' && typeof max === 'object') {
        if ('w' in x && 'w' in min && 'w' in max) return vec4(clamp(x.x, min.x, max.x), clamp(x.y, min.y, max.y), clamp(x.z, min.z, max.z), clamp(x.w, min.w, max.w));
        if ('z' in x && 'z' in min && 'z' in max) return vec3(clamp(x.x, min.x, max.x), clamp(x.y, min.y, max.y), clamp(x.z, min.z, max.z));
        return vec2(clamp(x.x, min.x, max.x), clamp(x.y, min.y, max.y));
    }
    return 0;
}

export function min(a: number, b: number): number;
export function min(a: vec2, b: vec2): vec2;
export function min(a: vec3, b: vec3): vec3;
export function min(a: vec4, b: vec4): vec4;
export function min(a: Vec | number, b: Vec | number): Vec | number {
    if (typeof a === 'number' && typeof b === 'number') return Math.min(a, b);
    if (typeof a === 'object' && typeof b === 'object') {
        if ('w' in a && 'w' in b) return vec4(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.min(a.z, b.z), Math.min(a.w, b.w));
        if ('z' in a && 'z' in b) return vec3(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.min(a.z, b.z));
        return vec2(Math.min(a.x, b.x), Math.min(a.y, b.y));
    }
    return 0;
}

export function max(a: number, b: number): number;
export function max(a: vec2, b: vec2): vec2;
export function max(a: vec3, b: vec3): vec3;
export function max(a: vec4, b: vec4): vec4;
export function max(a: Vec | number, b: Vec | number): Vec | number {
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'object' && typeof b === 'object') {
        if ('w' in a && 'w' in b) return vec4(Math.max(a.x, b.x), Math.max(a.y, b.y), Math.max(a.z, b.z), Math.max(a.w, b.w));
        if ('z' in a && 'z' in b) return vec3(Math.max(a.x, b.x), Math.max(a.y, b.y), Math.max(a.z, b.z));
        return vec2(Math.max(a.x, b.x), Math.max(a.y, b.y));
    }
    return 0;
}

export function abs(x: number): number;
export function abs(x: vec2): vec2;
export function abs(x: vec3): vec3;
export function abs(x: vec4): vec4;
export function abs(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.abs(x);
    if ('w' in x) return vec4(Math.abs(x.x), Math.abs(x.y), Math.abs(x.z), Math.abs(x.w));
    if ('z' in x) return vec3(Math.abs(x.x), Math.abs(x.y), Math.abs(x.z));
    return vec2(Math.abs(x.x), Math.abs(x.y));
}

export function sign(x: number): number;
export function sign(x: vec2): vec2;
export function sign(x: vec3): vec3;
export function sign(x: vec4): vec4;
export function sign(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.sign(x);
    if ('w' in x) return vec4(Math.sign(x.x), Math.sign(x.y), Math.sign(x.z), Math.sign(x.w));
    if ('z' in x) return vec3(Math.sign(x.x), Math.sign(x.y), Math.sign(x.z));
    return vec2(Math.sign(x.x), Math.sign(x.y));
}

export function floor(x: number): number;
export function floor(x: vec2): vec2;
export function floor(x: vec3): vec3;
export function floor(x: vec4): vec4;
export function floor(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.floor(x);
    if ('w' in x) return vec4(Math.floor(x.x), Math.floor(x.y), Math.floor(x.z), Math.floor(x.w));
    if ('z' in x) return vec3(Math.floor(x.x), Math.floor(x.y), Math.floor(x.z));
    return vec2(Math.floor(x.x), Math.floor(x.y));
}

export function ceil(x: number): number;
export function ceil(x: vec2): vec2;
export function ceil(x: vec3): vec3;
export function ceil(x: vec4): vec4;
export function ceil(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.ceil(x);
    if ('w' in x) return vec4(Math.ceil(x.x), Math.ceil(x.y), Math.ceil(x.z), Math.ceil(x.w));
    if ('z' in x) return vec3(Math.ceil(x.x), Math.ceil(x.y), Math.ceil(x.z));
    return vec2(Math.ceil(x.x), Math.ceil(x.y));
}

export function fract(x: number): number;
export function fract(x: vec2): vec2;
export function fract(x: vec3): vec3;
export function fract(x: vec4): vec4;
export function fract(x: Vec | number): Vec | number {
    if (typeof x === 'number') return x - Math.floor(x);
    if ('w' in x) return vec4(fract(x.x), fract(x.y), fract(x.z), fract(x.w));
    if ('z' in x) return vec3(fract(x.x), fract(x.y), fract(x.z));
    return vec2(fract(x.x), fract(x.y));
}

export function mod(x: number, y: number): number;
export function mod(x: vec2, y: vec2 | number): vec2;
export function mod(x: vec3, y: vec3 | number): vec3;
export function mod(x: vec4, y: vec4 | number): vec4;
export function mod(x: Vec | number, y: Vec | number): Vec | number {
    if (typeof x === 'number' && typeof y === 'number') return x - y * Math.floor(x / y);
    if (typeof x === 'object') {
        const yy = typeof y === 'number' ? { x: y, y: y, z: y, w: y } : y;
        if ('w' in x && 'w' in yy) return vec4(mod(x.x, yy.x), mod(x.y, yy.y), mod(x.z, yy.z), mod(x.w, yy.w));
        if ('z' in x && 'z' in yy) return vec3(mod(x.x, yy.x), mod(x.y, yy.y), mod(x.z, yy.z));
        return vec2(mod(x.x, yy.x), mod(x.y, yy.y));
    }
    return 0;
}

export function step(edge: number, x: number): number;
export function step(edge: vec2, x: vec2): vec2;
export function step(edge: vec3, x: vec3): vec3;
export function step(edge: vec4, x: vec4): vec4;
export function step(edge: Vec | number, x: Vec | number): Vec | number {
    if (typeof edge === 'number' && typeof x === 'number') return x < edge ? 0 : 1;
    if (typeof edge === 'object' && typeof x === 'object') {
        if ('w' in edge && 'w' in x) return vec4(step(edge.x, x.x), step(edge.y, x.y), step(edge.z, x.z), step(edge.w, x.w));
        if ('z' in edge && 'z' in x) return vec3(step(edge.x, x.x), step(edge.y, x.y), step(edge.z, x.z));
        return vec2(step(edge.x, x.x), step(edge.y, x.y));
    }
    return 0;
}

export function smoothstep(edge0: number, edge1: number, x: number): number;
export function smoothstep(edge0: vec2, edge1: vec2, x: vec2): vec2;
export function smoothstep(edge0: vec3, edge1: vec3, x: vec3): vec3;
export function smoothstep(edge0: vec4, edge1: vec4, x: vec4): vec4;
export function smoothstep(edge0: Vec | number, edge1: Vec | number, x: Vec | number): Vec | number {
    if (typeof edge0 === 'number' && typeof edge1 === 'number' && typeof x === 'number') {
        const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
        return t * t * (3 - 2 * t);
    }
    if (typeof edge0 === 'object' && typeof edge1 === 'object' && typeof x === 'object') {
        if ('w' in edge0 && 'w' in edge1 && 'w' in x) return vec4(smoothstep(edge0.x, edge1.x, x.x), smoothstep(edge0.y, edge1.y, x.y), smoothstep(edge0.z, edge1.z, x.z), smoothstep(edge0.w, edge1.w, x.w));
        if ('z' in edge0 && 'z' in edge1 && 'z' in x) return vec3(smoothstep(edge0.x, edge1.x, x.x), smoothstep(edge0.y, edge1.y, x.y), smoothstep(edge0.z, edge1.z, x.z));
        return vec2(smoothstep(edge0.x, edge1.x, x.x), smoothstep(edge0.y, edge1.y, x.y));
    }
    return 0;
}

export function reflect(i: vec2, n: vec2): vec2;
export function reflect(i: vec3, n: vec3): vec3;
export function reflect(i: Vec, n: Vec): Vec {
    const d = dot(n as vec2, i as vec2);
    return sub(i as vec2, mul(n as vec2, 2 * d));
}

export function refract(i: vec3, n: vec3, eta: number): vec3 {
    const d = dot(n, i);
    const k = 1 - eta * eta * (1 - d * d);
    if (k < 0) return vec3(0);
    return sub(mul(i, eta) as vec3, mul(n, eta * d + Math.sqrt(k)) as vec3) as vec3;
}

export function pow(x: number, y: number): number;
export function pow(x: vec2, y: vec2): vec2;
export function pow(x: vec3, y: vec3): vec3;
export function pow(x: vec4, y: vec4): vec4;
export function pow(x: Vec | number, y: Vec | number): Vec | number {
    if (typeof x === 'number' && typeof y === 'number') return Math.pow(x, y);
    if (typeof x === 'object' && typeof y === 'object') {
        if ('w' in x && 'w' in y) return vec4(Math.pow(x.x, y.x), Math.pow(x.y, y.y), Math.pow(x.z, y.z), Math.pow(x.w, y.w));
        if ('z' in x && 'z' in y) return vec3(Math.pow(x.x, y.x), Math.pow(x.y, y.y), Math.pow(x.z, y.z));
        return vec2(Math.pow(x.x, y.x), Math.pow(x.y, y.y));
    }
    return 0;
}

export function sqrt(x: number): number;
export function sqrt(x: vec2): vec2;
export function sqrt(x: vec3): vec3;
export function sqrt(x: vec4): vec4;
export function sqrt(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.sqrt(x);
    if ('w' in x) return vec4(Math.sqrt(x.x), Math.sqrt(x.y), Math.sqrt(x.z), Math.sqrt(x.w));
    if ('z' in x) return vec3(Math.sqrt(x.x), Math.sqrt(x.y), Math.sqrt(x.z));
    return vec2(Math.sqrt(x.x), Math.sqrt(x.y));
}

export function exp(x: number): number;
export function exp(x: vec2): vec2;
export function exp(x: vec3): vec3;
export function exp(x: vec4): vec4;
export function exp(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.exp(x);
    if ('w' in x) return vec4(Math.exp(x.x), Math.exp(x.y), Math.exp(x.z), Math.exp(x.w));
    if ('z' in x) return vec3(Math.exp(x.x), Math.exp(x.y), Math.exp(x.z));
    return vec2(Math.exp(x.x), Math.exp(x.y));
}

export function log(x: number): number;
export function log(x: vec2): vec2;
export function log(x: vec3): vec3;
export function log(x: vec4): vec4;
export function log(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.log(x);
    if ('w' in x) return vec4(Math.log(x.x), Math.log(x.y), Math.log(x.z), Math.log(x.w));
    if ('z' in x) return vec3(Math.log(x.x), Math.log(x.y), Math.log(x.z));
    return vec2(Math.log(x.x), Math.log(x.y));
}

export function sin(x: number): number;
export function sin(x: vec2): vec2;
export function sin(x: vec3): vec3;
export function sin(x: vec4): vec4;
export function sin(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.sin(x);
    if ('w' in x) return vec4(Math.sin(x.x), Math.sin(x.y), Math.sin(x.z), Math.sin(x.w));
    if ('z' in x) return vec3(Math.sin(x.x), Math.sin(x.y), Math.sin(x.z));
    return vec2(Math.sin(x.x), Math.sin(x.y));
}

export function cos(x: number): number;
export function cos(x: vec2): vec2;
export function cos(x: vec3): vec3;
export function cos(x: vec4): vec4;
export function cos(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.cos(x);
    if ('w' in x) return vec4(Math.cos(x.x), Math.cos(x.y), Math.cos(x.z), Math.cos(x.w));
    if ('z' in x) return vec3(Math.cos(x.x), Math.cos(x.y), Math.cos(x.z));
    return vec2(Math.cos(x.x), Math.cos(x.y));
}

export function tan(x: number): number;
export function tan(x: vec2): vec2;
export function tan(x: vec3): vec3;
export function tan(x: vec4): vec4;
export function tan(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.tan(x);
    if ('w' in x) return vec4(Math.tan(x.x), Math.tan(x.y), Math.tan(x.z), Math.tan(x.w));
    if ('z' in x) return vec3(Math.tan(x.x), Math.tan(x.y), Math.tan(x.z));
    return vec2(Math.tan(x.x), Math.tan(x.y));
}

export function asin(x: number): number;
export function asin(x: vec2): vec2;
export function asin(x: vec3): vec3;
export function asin(x: vec4): vec4;
export function asin(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.asin(x);
    if ('w' in x) return vec4(Math.asin(x.x), Math.asin(x.y), Math.asin(x.z), Math.asin(x.w));
    if ('z' in x) return vec3(Math.asin(x.x), Math.asin(x.y), Math.asin(x.z));
    return vec2(Math.asin(x.x), Math.asin(x.y));
}

export function acos(x: number): number;
export function acos(x: vec2): vec2;
export function acos(x: vec3): vec3;
export function acos(x: vec4): vec4;
export function acos(x: Vec | number): Vec | number {
    if (typeof x === 'number') return Math.acos(x);
    if ('w' in x) return vec4(Math.acos(x.x), Math.acos(x.y), Math.acos(x.z), Math.acos(x.w));
    if ('z' in x) return vec3(Math.acos(x.x), Math.acos(x.y), Math.acos(x.z));
    return vec2(Math.acos(x.x), Math.acos(x.y));
}

export function atan(y: number, x?: number): number;
export function atan(y: vec2, x?: vec2): vec2;
export function atan(y: vec3, x?: vec3): vec3;
export function atan(y: vec4, x?: vec4): vec4;
export function atan(y: Vec | number, x?: Vec | number): Vec | number {
    if (typeof y === 'number') return x !== undefined ? Math.atan2(y, x as number) : Math.atan(y);
    if ('w' in y) {
        const xx = x as vec4 | undefined;
        return xx ? vec4(Math.atan2(y.x, xx.x), Math.atan2(y.y, xx.y), Math.atan2(y.z, xx.z), Math.atan2(y.w, xx.w))
            : vec4(Math.atan(y.x), Math.atan(y.y), Math.atan(y.z), Math.atan(y.w));
    }
    if ('z' in y) {
        const xx = x as vec3 | undefined;
        return xx ? vec3(Math.atan2(y.x, xx.x), Math.atan2(y.y, xx.y), Math.atan2(y.z, xx.z))
            : vec3(Math.atan(y.x), Math.atan(y.y), Math.atan(y.z));
    }
    const xx = x as vec2 | undefined;
    return xx ? vec2(Math.atan2(y.x, xx.x), Math.atan2(y.y, xx.y))
        : vec2(Math.atan(y.x), Math.atan(y.y));
}

// ============================================================================
// GLSL-like Matrix Types for Fragment Shader Simulator
// ============================================================================

// --- Interfaces ---

export interface mat2 {
    m: [number, number, number, number];
}

export interface mat3 {
    m: [number, number, number, number, number, number, number, number, number];
}

export interface mat4 {
    m: [number, number, number, number, number, number, number, number,
        number, number, number, number, number, number, number, number];
}

// --- Matrix Functions ---

export function mat2(d: number = 1): mat2 {
    return { m: [d, 0, 0, d] };
}

export function mat3(d: number = 1): mat3 {
    return { m: [d, 0, 0, 0, d, 0, 0, 0, d] };
}

export function mat4(d: number = 1): mat4 {
    return { m: [d, 0, 0, 0, 0, d, 0, 0, 0, 0, d, 0, 0, 0, 0, d] };
}

// --- Expose to window ---

window.mat2 = mat2;
window.mat3 = mat3;
window.mat4 = mat4;


// --- Expose to window ---

window.vec2 = vec2;
window.vec3 = vec3;
window.vec4 = vec4;
window.add = add;
window.sub = sub;
window.mul = mul;
window.div = div;
window.dot = dot;
window.cross = cross;
window.len = length;
window.distance = distance;
window.normalize = normalize;
window.mix = mix;
window.clamp = clamp;
window.min = min;
window.max = max;
window.abs = abs;
window.sign = sign;
window.floor = floor;
window.ceil = ceil;
window.fract = fract;
window.mod = mod;
window.step = step;
window.smoothstep = smoothstep;
window.reflect = reflect;
window.refract = refract;
window.pow = pow;
window.sqrt = sqrt;
window.exp = exp;
window.log = log;
window.sin = sin;
window.cos = cos;
window.tan = tan;
window.asin = asin;
window.acos = acos;
window.atan = atan;
// --- Scalar types ---

export type float = number;
export type int = number;
export type bool = boolean;

// --- Sampler types ---

export interface sampler2D {
    width: number;
    height: number;
    data: Uint8Array | Float32Array;
}

export interface samplerCube {
    size: number;
    faces: [sampler2D, sampler2D, sampler2D, sampler2D, sampler2D, sampler2D];
}
