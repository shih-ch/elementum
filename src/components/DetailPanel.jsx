import { CAT_COLORS, CAT_LABELS } from '../data/constants.js';
import { getState } from '../utils.js';
import OrbitalViewer from './OrbitalViewer.jsx';
import AufbauDiagram from './AufbauDiagram.jsx';

const STATE_MAP = { solid: "固態", liquid: "液態", gas: "氣態", unknown: "未知" };

export default function DetailPanel({ el, temp, onClose }) {
  if (!el) return null;
  const c = CAT_COLORS[el.cat];
  const state = getState(el, temp);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)",
      backdropFilter: "blur(10px)", display: "flex", alignItems: "center",
      justifyContent: "center", zIndex: 1000, padding: 16,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0d1117", border: `1.5px solid ${c.bg}55`, borderRadius: 16,
        padding: 24, maxWidth: 520, width: "100%", maxHeight: "90vh", overflowY: "auto",
        boxShadow: `0 0 80px ${c.glow}22`,
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{
              width: 72, height: 72, borderRadius: 14, background: `${c.bg}18`,
              border: `2px solid ${c.bg}`, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 30px ${c.glow}33`,
            }}>
              <span style={{ fontSize: 10, color: "#fff8" }}>{el.z}</span>
              <span style={{ fontSize: 32, fontWeight: 800, color: c.bg, lineHeight: 1 }}>{el.sym}</span>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#e6edf3" }}>{el.name}</div>
              <div style={{ fontSize: 16, color: "#8b949e" }}>{el.cn}</div>
              <span style={{
                display: "inline-block", marginTop: 4, padding: "2px 10px", borderRadius: 20,
                background: `${c.bg}22`, border: `1px solid ${c.bg}44`, fontSize: 11, color: c.bg,
              }}>{CAT_LABELS[el.cat]} · {el.bl.toUpperCase()}區</span>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: "none", border: "none", color: "#fff6",
            fontSize: 22, cursor: "pointer",
          }}>✕</button>
        </div>

        {/* 3D Orbital */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#8b949e", marginBottom: 6 }}>
            ⚛ 電子軌域雲 · {el.bl.toUpperCase()} Orbital
          </div>
          <OrbitalViewer element={el} />
        </div>

        {/* Aufbau Diagram */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#8b949e", marginBottom: 4 }}>
            📊 電子填充 Aufbau · {el.ec}
          </div>
          <AufbauDiagram element={el} />
        </div>

        {/* Properties */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
          {[
            ["原子量", `${el.mass} u`],
            ["密度", el.den ? `${el.den} g/cm³` : "N/A"],
            ["熔點", el.mp !== null ? `${el.mp} °C` : "N/A"],
            ["沸點", el.bp !== null ? `${el.bp} °C` : "N/A"],
            [`物態 (${temp}°C)`, STATE_MAP[state]],
            ["電負度", el.en ?? "N/A"],
            ["原子半徑", el.ar ? `${el.ar} pm` : "N/A"],
            ["游離能", el.ie ? `${el.ie} kJ/mol` : "N/A"],
            ["發現年", el.yr < 0 ? `~${Math.abs(el.yr)} BC` : `${el.yr}`],
          ].map(([k, v], i) => (
            <div key={i}>
              <div style={{ fontSize: 10, color: "#8b949e" }}>{k}</div>
              <div style={{ fontSize: 13, color: "#e6edf3", fontFamily: "'JetBrains Mono', monospace" }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
