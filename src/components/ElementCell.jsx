import { CAT_COLORS, PROP_INFO } from '../data/constants.js';
import { getState, lerpColor } from '../utils.js';

export default function ElementCell({ el, temp, mode, propKey, isFaded, isSelected, onClick }) {
  const c = CAT_COLORS[el.cat];
  const state = getState(el, temp);

  let bgColor = `${c.bg}22`;
  let borderColor = `${c.bg}80`;

  if (mode === "heatmap" && propKey) {
    const info = PROP_INFO[propKey];
    const val = el[propKey];
    if (val !== null && val !== undefined) {
      const t = Math.max(0, Math.min(1, (val - info.min) / (info.max - info.min)));
      bgColor = lerpColor(info.colorA, info.colorB, t).replace("rgb", "rgba").replace(")", ",0.35)");
      borderColor = lerpColor(info.colorA, info.colorB, t).replace("rgb", "rgba").replace(")", ",0.7)");
    } else {
      bgColor = "#ffffff08";
      borderColor = "#ffffff20";
    }
  }

  return (
    <div
      onClick={() => onClick(el)}
      style={{
        position: "relative", background: isFaded ? "#ffffff06" : bgColor,
        border: `1px ${!isFaded && state === "gas" ? "dashed" : "solid"} ${isFaded ? "#ffffff15" : borderColor}`,
        borderRadius: 3, cursor: "pointer", padding: "1px 2px",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", transition: "all 0.15s ease",
        opacity: isFaded ? 0.2 : 1,
        boxShadow: isSelected ? `0 0 14px ${c.glow}aa, inset 0 0 8px ${c.glow}44` : "none",
        transform: isSelected ? "scale(1.12)" : "scale(1)",
        zIndex: isSelected ? 5 : 1, minWidth: 0, overflow: "hidden",
      }}
      onMouseEnter={e => {
        if (!isFaded) {
          e.currentTarget.style.transform = "scale(1.12)";
          e.currentTarget.style.zIndex = 10;
          e.currentTarget.style.boxShadow = `0 0 14px ${c.glow}88`;
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = isSelected ? "scale(1.12)" : "scale(1)";
        e.currentTarget.style.zIndex = isSelected ? 5 : 1;
        e.currentTarget.style.boxShadow = isSelected
          ? `0 0 14px ${c.glow}aa, inset 0 0 8px ${c.glow}44` : "none";
      }}
    >
      <span style={{ fontSize: "0.45em", color: "#fff7", lineHeight: 1 }}>{el.z}</span>
      <span style={{
        fontSize: "1.05em", fontWeight: 700, lineHeight: 1.1,
        color: mode === "heatmap" ? "#e6edf3" : c.bg,
      }}>{el.sym}</span>
      <span style={{ fontSize: "0.38em", color: "#fff5", lineHeight: 1, whiteSpace: "nowrap" }}>{el.cn}</span>
      {state === "liquid" && !isFaded && (
        <div className="el-liquid-bar" style={{ background: c.bg }} />
      )}
      {state === "gas" && !isFaded && (
        <>
          <span className="el-gas-p" style={{ background: c.bg, width: 2.5, height: 2.5, bottom: '15%', left: '20%', animationDuration: '1.8s' }} />
          <span className="el-gas-p" style={{ background: c.bg, width: 2, height: 2, bottom: '10%', left: '55%', animationDuration: '2.3s', animationDelay: '0.5s' }} />
          <span className="el-gas-p" style={{ background: c.bg, width: 2.5, height: 2.5, bottom: '20%', left: '78%', animationDuration: '2.8s', animationDelay: '1s' }} />
        </>
      )}
    </div>
  );
}
