import './portedMath';
import { vec2, vec4 } from './portedMath';

export interface FragmentShader {
    /**
     * will access to the global values such as
     * @example
     * uResolution: vec2
     * uTime: number;
     * vUv: vec2;
     * aPosition: vec2;
     * gl_FragColor: vec4;
     */
    main: () => void
};

export class GLSLEmulator {
    private _canvas: HTMLCanvasElement;
    private _ctx: CanvasRenderingContext2D;
    private _width: number;
    private _height: number;
    private _currentShaderProgram: FragmentShader = { main: () => { } };

    constructor(canvas: HTMLCanvasElement, width = 300, height = 300) {
        this._width = width;
        this._height = height;
        this._canvas = canvas;
        this._canvas.width = width;
        this._canvas.height = height;
        this._canvas.style.width = `${width}px`;
        this._canvas.style.height = `${height}px`;
        this._ctx = this._canvas.getContext('2d')!;

        // Initialize globals
        window.uResolution = vec2(width, height);
        window.uTime = 0;

        this._loop = this._loop.bind(this);
        this._loop()
    }

    useShaderProgram(program: FragmentShader) {
        this._currentShaderProgram = program;
    }

    private _loop() {
        window.uTime = performance.now() / 1000;

        if (this._currentShaderProgram) {
            const imageData = this._ctx.createImageData(this._width, this._height);
            const data = imageData.data;

            for (let y = 0; y < this._height; y++) {
                for (let x = 0; x < this._width; x++) {
                    // Set globals before each fragment
                    window.gl_FragColor = vec4(0, 0, 0, 0);
                    window.vUv = vec2(x / this._width, y / this._height);
                    window.aPosition = vec2(x, y);

                    // Run fragment shader
                    this._currentShaderProgram.main();

                    // Write to buffer (convert 0-1 to 0-255)
                    const idx = (y * this._width + x) * 4;
                    data[idx] = Math.floor(window.gl_FragColor.r * 255);
                    data[idx + 1] = Math.floor(window.gl_FragColor.g * 255);
                    data[idx + 2] = Math.floor(window.gl_FragColor.b * 255);
                    data[idx + 3] = Math.floor(window.gl_FragColor.a * 255);
                }
            }

            this._ctx.putImageData(imageData, 0, 0);
        }

        window.requestAnimationFrame(this._loop)
    }
}
