import type { FragmentShader } from "../glslEmulator/GLSLEmulator";

// one of the examples from three journey course
export const testFragmentShader: FragmentShader = {
  main: () => {

    const wavedUv = vec2(
      vUv.x,
      vUv.y + sin(vUv.x * uTime) * 0.4
    );


    const strength = 1.0 - step(0.01, abs(distance(wavedUv, vec2(0.5)) - 0.25));

    gl_FragColor = vec4(strength, strength, strength, 1.0);
  }
}
