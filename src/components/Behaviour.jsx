/**
 * Small animated visuals showing what each build does. Decorative (aria-hidden);
 * every loop is 4 s. SMIL motion is paused by the global motion toggle and under
 * reduced motion (see Builds.jsx); CSS loops pause through html[data-paused].
 */

const LINE = "M30 92 C 70 92, 70 28, 120 28 S 170 92, 210 92 S 270 28, 300 40";
const MAZE = "M28 100 V 76 H 92 V 44 H 52 V 20 H 172 V 52 H 236 V 20 H 292";

function Robot() {
  return (
    <g className="bv-robot">
      <rect x="-9" y="-7" width="18" height="14" rx="3" />
      <rect x="-6" y="-10" width="12" height="3" rx="1" className="bv-wheel" />
      <rect x="-6" y="7" width="12" height="3" rx="1" className="bv-wheel" />
      <circle cx="7" cy="0" r="2" className="bv-eye" />
    </g>
  );
}

export function LineVisual() {
  return (
    <svg className="bv" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
      <path d={LINE} className="bv-track" />
      <path d={LINE} className="bv-trail" pathLength="100" />
      <g>
        <Robot />
        <animateMotion dur="4s" repeatCount="indefinite" rotate="auto" path={LINE} />
      </g>
      <circle cx="30" cy="92" r="4" className="bv-start" />
    </svg>
  );
}

export function MazeVisual() {
  const walls =
    "M14 8 H306 V112 H14 Z M14 64 H72 M108 32 V88 M36 32 H108 M140 32 V112 M140 32 H204 M204 32 V88 M172 64 H264 M264 8 V40 M236 88 H306";
  return (
    <svg className="bv" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
      <path d={walls} className="bv-walls" />
      <path d={MAZE} className="bv-route" pathLength="100" />
      <g>
        <circle r="6" className="bv-dot" />
        <animateMotion dur="4s" repeatCount="indefinite" path={MAZE} />
      </g>
      <text x="300" y="16" textAnchor="end" className="bv-tag">EXIT</text>
    </svg>
  );
}

export function GasVisual() {
  return (
    <svg className="bv" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
      <text x="20" y="22" className="bv-tag">GAS LEVEL</text>
      <rect x="20" y="32" width="190" height="16" rx="8" className="bv-bar-bg" />
      <rect x="20" y="32" width="190" height="16" rx="8" className="bv-gas" />
      <line x1="152" y1="26" x2="152" y2="56" className="bv-thresh" />
      <text x="20" y="80" className="bv-tag">FLAME</text>
      <g transform="translate(20 88)">
        <path d="M10 24c-5 0-8-3-8-8 0-5 4-7 5-12 3 2 4 4 4 6 1-1 2-2 2-4 3 3 5 7 5 10 0 5-3 8-8 8z" className="bv-flame" />
      </g>
      <g className="bv-alarm" transform="translate(262 60)">
        <circle r="34" className="bv-ring r2" />
        <circle r="24" className="bv-ring r1" />
        <circle r="14" className="bv-bell" />
        <text y="4" textAnchor="middle" className="bv-alarm-t">!</text>
      </g>
      <text x="262" y="114" textAnchor="middle" className="bv-tag bv-alarm-label">ALARM</text>
    </svg>
  );
}

export function SoilVisual() {
  return (
    <svg className="bv" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
      <text x="20" y="22" className="bv-tag">SOIL MOISTURE</text>
      <rect x="20" y="32" width="190" height="16" rx="8" className="bv-bar-bg" />
      <rect x="20" y="32" width="190" height="16" rx="8" className="bv-soil" />
      <line x1="80" y1="26" x2="80" y2="56" className="bv-thresh" />
      <path d="M20 96 Q 60 84 100 96 T 180 96 T 260 96" className="bv-ground" />
      {[60, 110, 160, 210].map((x, i) => (
        <path key={x} d={`M${x} 64 c-3 5 -5 8 -5 11 a5 5 0 0 0 10 0 c0 -3 -2 -6 -5 -11z`} className={`bv-drop d${i}`} />
      ))}
      <g transform="translate(262 46)">
        <rect x="-26" y="-18" width="52" height="36" rx="8" className="bv-pump" />
        <text y="4" textAnchor="middle" className="bv-pump-t">PUMP</text>
      </g>
    </svg>
  );
}

export function TankVisual() {
  return (
    <svg className="bv" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
      <rect x="40" y="10" width="110" height="100" rx="6" className="bv-tank" />
      <clipPath id="tank-clip">
        <rect x="42" y="12" width="106" height="96" rx="5" />
      </clipPath>
      <g clipPath="url(#tank-clip)">
        <rect x="42" y="12" width="106" height="96" className="bv-water" />
      </g>
      <line x1="34" y1="30" x2="156" y2="30" className="bv-thresh" />
      <line x1="34" y1="90" x2="156" y2="90" className="bv-thresh" />
      <text x="164" y="33" className="bv-tag">FULL</text>
      <text x="164" y="93" className="bv-tag">LOW</text>
      <g transform="translate(262 60)">
        <rect x="-30" y="-18" width="60" height="36" rx="8" className="bv-pump bv-pump-tank" />
        <text y="4" textAnchor="middle" className="bv-pump-t">PUMP</text>
      </g>
    </svg>
  );
}

const map = { line: LineVisual, maze: MazeVisual, gas: GasVisual, soil: SoilVisual, tank: TankVisual };
export default function Behaviour({ kind }) {
  const C = map[kind];
  return C ? <C /> : null;
}
