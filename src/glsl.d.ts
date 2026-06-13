import { vec2, vec3, vec4, mat2, mat3, mat4 } from './glslimport { vec2 } from './glslWrapper/portedMath';/portedMath';

declare global {
    // Fragment shader outputs
    var gl_FragColor: vec4;
    var gl_FragCoord: vec4;

    // Common attributes/varyings
    var vUv: vec2;
    var aPosition: vec2;

    // Uniforms (add more as needed)
    var uTime: number;
    var uResolution: vec2;

    // Vector constructors
    var vec2: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').vec2;
    var vec3: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').vec3;
    var vec4: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').vec4;

    // Matrix constructors
    var mat2: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mat2;
    var mat3: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mat3;
    var mat4: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mat4;

    // Vector math functions
    var add: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').add;
    var sub: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').sub;
    var mul: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mul;
    var div: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').div;
    var dot: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').dot;
    var cross: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').cross;
    var len: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').length;
    var distance: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').distance;
    var normalize: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').normalize;
    var mix: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mix;
    var clamp: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').clamp;
    var min: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').min;
    var max: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').max;
    var abs: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').abs;
    var sign: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').sign;
    var floor: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').floor;
    var ceil: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').ceil;
    var fract: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').fract;
    var mod: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').mod;
    var step: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').step;
    var smoothstep: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').smoothstep;
    var reflect: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').reflect;
    var refract: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').refract;
    var pow: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').pow;
    var sqrt: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').sqrt;
    var exp: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').exp;
    var log: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').log;
    var sin: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').sin;
    var cos: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').cos;
    var tan: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').tan;
    var asin: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').asin;
    var acos: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').acos;
    var atan: typeof import('./glslimport { vec2 } from './glslWrapper/portedMath';/portedMath').atan;
}

export { };
