import { useEffect, useRef } from "react";
import { useMotion, prefersReducedMotion } from "../motion.jsx";

/**
 * The page's one shader effect: a field of sensor traces.
 * Rows of signal lines, calm on the left behind the text and noisy on the right;
 * the pointer disturbs the traces near it. One WebGL context, paused off-screen,
 * a single still frame under reduced motion, and a CSS still if WebGL is refused.
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_t;
uniform vec2 u_m;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  float N = 44.0;
  float px = u_res.y / N;
  float y = uv.y * N;
  float row = floor(y);
  vec3 bg = vec3(0.043, 0.051, 0.047);
  vec3 col = vec3(0.0);
  for (int k = -2; k <= 2; k++) {
    float r = row + float(k);
    float rn = (r + 0.5) / N;
    float x = uv.x * aspect;
    float env = smoothstep(0.30, 0.92, uv.x) * (0.25 + 0.75 * smoothstep(0.0, 0.42, 0.5 - abs(rn - 0.55)));
    float pm = exp(-7.0 * length(vec2((uv.x - u_m.x) * aspect, rn - u_m.y)));
    float d = (noise(vec2(x * 2.0 + r * 0.37, u_t * 0.32 + r * 0.13)) - 0.5) * 2.0;
    d += (noise(vec2(x * 7.5 + r * 1.7, u_t * 0.85)) - 0.5) * 0.55;
    float off = d * env * 3.4 + pm * 0.9 * sin(x * 16.0 - u_t * 3.0);
    float dist = abs(y - (r + 0.5 + off));
    float w = 0.55 / px;
    float a = 1.0 - smoothstep(w, w + 1.1 / px, dist);
    float lit = step(0.84, hash(vec2(r, 7.0)));
    vec3 c = mix(vec3(0.26, 0.30, 0.28), vec3(0.78, 0.96, 0.38), clamp(lit * env * 1.3 + pm * 0.8, 0.0, 1.0));
    float fade = 0.22 + 0.78 * smoothstep(0.05, 0.6, uv.x);
    col = max(col, c * a * fade);
  }
  gl_FragColor = vec4(bg + col, 1.0);
}`;

export default function SignalField() {
  const ref = useRef(null);
  const { paused } = useMotion();
  const pausedRef = useRef(paused);
  const kick = useRef(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    kick.current();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      canvas.parentElement.dataset.fallback = "true";
      return;
    }
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.parentElement.dataset.fallback = "true";
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uT = gl.getUniformLocation(prog, "u_t");
    const uM = gl.getUniformLocation(prog, "u_m");

    const reduce = prefersReducedMotion();
    let raf = 0;
    let visible = true;
    let t = 14.0;
    let last = performance.now();
    const m = { x: 0.78, y: 0.5, tx: 0.78, ty: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const draw = () => {
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, t);
      gl.uniform2f(uM, m.x, m.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      draw();
      if (running()) raf = requestAnimationFrame(frame);
    };
    const running = () => visible && !pausedRef.current && !reduce;
    kick.current = () => {
      if (running() && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      m.tx = (e.clientX - r.left) / r.width;
      m.ty = 1 - (e.clientY - r.top) / r.height;
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      kick.current();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();
    kick.current();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div className="signal" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
