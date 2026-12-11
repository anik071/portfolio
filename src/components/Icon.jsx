import { iconNames } from "../content.js";

// Real product icons from Devicon (MIT), kept in their own colours on light tiles.
const files = import.meta.glob("../assets/icons/*.svg", { eager: true, query: "?url", import: "default" });
const url = (name) => files[`../assets/icons/${name}.svg`];

export default function Icon({ name, size = 28, label = false }) {
  const src = url(name);
  if (!src) return null;
  return (
    <span className="icon-tile" style={{ "--s": `${size}px` }}>
      <img src={src} alt={label ? "" : iconNames[name] ?? name} width={size} height={size} loading="lazy" />
      {label && <span className="icon-label">{iconNames[name] ?? name}</span>}
    </span>
  );
}
