import { useMemo } from 'react';
import { COMPOUNDS } from '../data/elements.js';
import { CAT_COLORS } from '../data/constants.js';

export default function SynthesisPanel({ el1, el2, onClear }) {
  const found = useMemo(() => {
    if (!el1 || !el2) return [];
    return COMPOUNDS.filter(c => c.els.includes(el1.z) && c.els.includes(el2.z));
  }, [el1, el2]);

  const c1 = el1 ? CAT_COLORS[el1.cat] : null;
  const c2 = el2 ? CAT_COLORS[el2.cat] : null;

  const ElBadge = ({ el, color }) => (
    <div style={{
      padding: "6px 14px", borderRadius: 8,
      background: `${color.bg}22`, border: `1px solid ${color.bg}`,
      display: "flex", alignItems: "center", gap: 6,
    }}>
      <span style={{ fontSize: 18, fontWeight: 700, color: color.bg }}>{el.sym}</span>
      <span style={{ fontSize: 12, color: "#fff8" }}>{el.cn}</span>
    </div>
  );

  const Placeholder = ({ text }) => (
    <div style={{
      padding: "6px 14px", borderRadius: 8,
      border: "1px dashed #ffffff33", color: "#ffffff44", fontSize: 12,
    }}>{text}</div>
  );

  return (
    <div style={{
      background: "#ffffff06", border: "1px solid #ffffff15", borderRadius: 12,
      padding: 16, marginBottom: 12, maxWidth: 900, margin: "0 auto 12px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {el1 ? <ElBadge el={el1} color={c1} /> : <Placeholder text="點擊選第一個元素" />}
          <span style={{ fontSize: 20, color: "#ffffff44" }}>+</span>
          {el2 ? <ElBadge el={el2} color={c2} /> : <Placeholder text="點擊選第二個元素" />}
          <span style={{ fontSize: 20, color: "#ffffff44" }}>=</span>

          {el1 && el2 && found.length > 0 ? (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {found.map((c, i) => (
                <div key={i} style={{
                  padding: "6px 12px", borderRadius: 8,
                  background: "linear-gradient(135deg,#4dabf722,#9775fa22)",
                  border: "1px solid #9775fa55",
                }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#e6edf3", fontFamily: "'JetBrains Mono',monospace" }}>{c.formula}</div>
                  <div style={{ fontSize: 10, color: "#8b949e" }}>{c.name}</div>
                  <div style={{ fontSize: 9, color: "#9775fa" }}>{c.type}鍵</div>
                </div>
              ))}
            </div>
          ) : el1 && el2 ? (
            <span style={{ fontSize: 12, color: "#ffffff44" }}>無已知常見化合物</span>
          ) : null}
        </div>
        {(el1 || el2) && (
          <button onClick={onClear} style={{
            marginLeft: "auto", background: "#ffffff0a", border: "1px solid #ffffff20",
            borderRadius: 6, padding: "4px 12px", color: "#fff8", fontSize: 11,
            cursor: "pointer", fontFamily: "inherit",
          }}>清除</button>
        )}
      </div>
    </div>
  );
}
