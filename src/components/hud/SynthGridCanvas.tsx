import { useEffect, useRef } from "react";
import type { HudMode } from "../../hooks/useHudMode";

interface SynthGridCanvasProps {
  mode: HudMode;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform float u_time;
  uniform float u_animate;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv.x += u_pointer.x * 0.035;
    uv.y += u_pointer.y * 0.018;

    vec3 deep = vec3(0.031, 0.027, 0.063);
    vec3 raised = vec3(0.078, 0.067, 0.145);
    float vignette = 1.0 - smoothstep(0.18, 0.82, distance(uv, vec2(0.5, 0.56)));
    vec3 color = mix(deep, raised, vignette * 0.46);

    float horizon = 0.39;
    float depth = max(horizon - uv.y, 0.012);
    float perspective = 1.0 / depth;
    float worldX = (uv.x - 0.5) * perspective * 1.55;
    float verticalLine = 1.0 - smoothstep(0.0, 0.018, abs(fract(worldX * 0.5) - 0.5));
    float horizonLine = 1.0 - smoothstep(0.0, 0.018, abs(fract(perspective * 0.15 + u_time * 0.028) - 0.5));
    float floorFade = 1.0 - smoothstep(0.0, horizon, uv.y);
    float grid = max(verticalLine, horizonLine) * floorFade * step(uv.y, horizon);
    color += vec3(0.38, 0.035, 0.19) * grid * 0.28;

    float horizonGlow = exp(-abs(uv.y - horizon) * 48.0);
    color += vec3(0.0, 0.47, 0.53) * horizonGlow * 0.19;
    float scanY = fract(u_time * 0.035);
    float scan = exp(-abs(uv.y - scanY) * 150.0) * u_animate;
    color += vec3(0.0, 0.72, 0.78) * scan * 0.11;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function SynthGridCanvas({ mode }: SynthGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const position = gl.getAttribLocation(program, "a_position");
    const resolution = gl.getUniformLocation(program, "u_resolution");
    const pointer = gl.getUniformLocation(program, "u_pointer");
    const time = gl.getUniformLocation(program, "u_time");
    const animate = gl.getUniformLocation(program, "u_animate");
    const buffer = gl.createBuffer();
    if (position < 0 || !buffer || !resolution || !pointer || !time || !animate) return;

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const active = mode === "OVERDRIVE";
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let frameId = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, active ? 1.5 : 1);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const render = (timestamp: number) => {
      resize();
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform2f(pointer, currentPointer.x, currentPointer.y);
      gl.uniform1f(time, active ? timestamp * 0.001 : 0);
      gl.uniform1f(animate, active ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (active) frameId = requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      targetPointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      targetPointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };

    resize();
    render(0);
    if (active) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("blur", onPointerLeave);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="synth-grid-canvas" aria-hidden="true" />;
}
