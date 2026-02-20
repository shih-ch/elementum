import { useState, useEffect } from 'react';
import { getAufbauFilling } from '../utils.js';

const TYPE_COLORS = { s: "#4dabf7", p: "#69db7c", d: "#ffd43b", f: "#f783ac" };

export default function AufbauDiagram({ element }) {
  const filling = getAufbauFilling(element.z);
  const [step, setStep] = useState(filling.length);

  useEffect(() => {
    setStep(0);
    let i = 0;
    const iv = setInterval(() => {
      i++;
      if (i >= filling.length) { clearInterval(iv); setStep(filling.length); return; }
      setStep(i + 1);
    }, 120);
    return () => clearInterval(iv);
  }, [element.z]);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, padding: "8px 0" }}>
      {filling.map((f, i) => {
        const active = i < step;
        const type = f.orbital.slice(-1);
        const color = TYPE_COLORS[type];
        return (
          <div key={f.orbital} style={{
            display: "flex", alignItems: "center", gap: 3,
            padding: "3px 6px", borderRadius: 6, fontSize: 11,
            background: active ? `${color}22` : "#ffffff08",
            border: `1px solid ${active ? color + "66" : "#ffffff15"}`,
            transition: "all 0.3s ease",
            opacity: active ? 1 : 0.3,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            <span style={{ color, fontWeight: 600 }}>{f.orbital}</span>
            <div style={{ display: "flex", gap: 1 }}>
              {Array.from({ length: f.max / 2 }, (_, j) => {
                const e1 = j * 2 < f.fill;
                const e2 = j * 2 + 1 < f.fill;
                return (
                  <div key={j} style={{
                    width: 12, height: 16, borderRadius: 2,
                    border: `1px solid ${color}44`,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    fontSize: 8, lineHeight: 1,
                  }}>
                    {active && e1 && <span style={{ color }}>↑</span>}
                    {active && e2 && <span style={{ color }}>↓</span>}
                  </div>
                );
              })}
            </div>
            <span style={{ color: "#ffffff55", fontSize: 10 }}>{active ? f.fill : ""}</span>
          </div>
        );
      })}
    </div>
  );
}
