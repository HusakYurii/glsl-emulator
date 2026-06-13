import type { FragmentShader } from "../glslEmulator/GLSLEmulator";
import { vec2, vec3 } from "../glslEmulator/portedMath";

const random2 = (p: vec2) => {
    const dot1 = dot(p, vec2(127.1, 311.7));
    const dot2 = dot(p, vec2(269.5, 183.3));
    const sinValue = sin(vec2(dot1, dot2));
    return fract(mul(sinValue, 43758.5453));
}

export const cellularNoise2: FragmentShader = {
    main: () => {
        let st: vec2 = vec2(vUv.x, vUv.y);
        st = mul(st, uResolution.x / uResolution.y);
        let color: vec3 = vec3(0.0, 0.0, 0.0);
        debugger;
        // Scale
        st = mul(st, 3.0);

        // Tile the space
        const i_st: vec2 = floor(st);
        const f_st: vec2 = fract(st);

        let m_dist: number = 1.0;  // minimum distance

        for (let y = -1; y <= 1; y++) {
            for (let x = -1; x <= 1; x++) {
                // Neighbor place in the grid
                const neighbor: vec2 = vec2(x, y);

                // Random position from current + neighbor place in the grid
                let point: vec2 = random2(vec2(i_st.x + neighbor.x, i_st.y + neighbor.y));

                // Animate the point
                const m = mul(point, 6.2831);
                const s = vec2(m.x + uTime, m.y + uTime);
                point = mul(sin(s), 0.5);

                // Vector between the pixel and the point
                const s1 = vec2(point.x + neighbor.x, point.y + neighbor.y);
                const diff = vec2(s1.x - f_st.x, s1.y - f_st.y);

                // Distance to the point
                const dist = Math.sqrt(dot(diff, diff));

                // Keep the closer distance
                m_dist = min(m_dist, dist);
            }
        }

        // Draw the min distance (distance field)
        color = vec3(color.x + m_dist, color.y + m_dist, color.z + m_dist);

        // Draw cell center
        const steped = 1. - step(.02, m_dist);

        color = vec3(color.x + steped, color.y + steped, color.z + steped);

        // Draw grid
        color.r += step(.98, f_st.x) + step(.98, f_st.y);

        // Show isolines
        // color -= step(.7,abs(sin(27.0*m_dist)))*.5;

        gl_FragColor = vec4(color.x, color.y, color.z, 1.0);
    }
}