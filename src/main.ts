import { cellularNoise } from './examples/cellularNoise';
import { cellularNoise2 } from './examples/cellularNoise2';
import { testFragmentShader } from './examples/testFragmentShader';
import { GLSLEmulator, type FragmentShader } from './glslEmulator/GLSLEmulator';
import './style.css'


const canvasHolder = new GLSLEmulator(
  document.getElementById('canvas') as HTMLCanvasElement,
  300, 300
)


canvasHolder.useShaderProgram(cellularNoise2)