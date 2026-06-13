// adapted from https://thebookofshaders.com/12/

import type { FragmentShader } from "../glslEmulator/GLSLEmulator";


export const cellularNoise: FragmentShader = {
    main: () => {
        const st = vec2(vUv.x, vUv.y);
        st.x *= uResolution.x / uResolution.y;

        let color = vec3(0.0, 0.0, 0.0);

        // Cell positions
        const point = [
            vec2(0.83, 0.75),
            vec2(0.60, 0.07),
            vec2(0.28, 0.64),
            vec2(0.31, 0.26),
        ]

        let m_dist = 1.0;  // minimum distance

        // Iterate through the points positions
        for (let i = 0; i < 4; i++) {
            const dist = distance(st, point[i]);

            // Keep the closer distance
            m_dist = min(m_dist, dist);
        }

        // Draw the min distance (distance field)
        color = add(color, vec3(m_dist, m_dist, m_dist));

        // Show isolines
        // color -= step(.7,abs(sin(50.0*m_dist)))*.3;

        gl_FragColor = vec4(color.r, color.g, color.b, 1.0);
    }
}