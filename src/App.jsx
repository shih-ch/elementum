import { useState, useMemo, useCallback } from 'react';
import { ELEMENTS } from './data/elements.js';
import { CAT_COLORS, CAT_LABELS, PROP_INFO, MODES } from './data/constants.js';
import { getGridPos, getTimelineEra } from './utils.js';
import ElementCell from './components/ElementCell.jsx';
import DetailPanel from './components/DetailPanel.jsx';
import SynthesisPanel from './components/SynthesisPanel.jsx';

export default function App() {
  const [mode, setMode] = useState("table");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [temp, setTemp] = useState(25);
  const [highlightCat, setHighlightCat] = useState(null);
  const [propKey, setPropKey] = useState("en");
  const [synth1, setSynth1] = useState(null);
  const [synth2, setSynth2] = useState(null);
  const [timeYear, setTimeYear] = useState(2025);

  const filtered = useMemo(() => {
    if (!search) return null;
    const s = search.toLowerCase();
    return new Set(
      ELEMENTS.filter(el =>
        el.sym.toLowerCase().includes(s) || el.name.toLowerCase().includes(s) ||
        el.cn.includes(s) || String(el.z).includes(s)
      ).map(el => el.z)
    );
  }, [search]);

  const discoveredCount = useMemo(
    () => ELEMENTS.filter(el => el.yr <= timeYear).length,
    [timeYear]
  );

  const handleCellClick = useCallback((el) => {
    if (mode === "synthesis") {
      if (!synth1) setSynth1(el);
      else if (!synth2 && el.z !== synth1.z) setSynth2(el);
      else { setSynth1(el); setSynth2(null); }
    } else {
      setSelected(el);
    }
  }, [mode, synth1, synth2]);

  const isFaded = useCallback((el) => {
    if (filtered && !filtered.has(el.z)) return true;
    if (highlightCat && el.cat !== highlightCat) return true;
    if (mode === "timeline" && el.yr > timeYear) return true;
    return false;
  }, [filtered, highlightCat, mode, timeYear]);

  const isSelected = useCallback((el) => {
    if (mode === "synthesis") return el.z === synth1?.z || el.z === synth2?.z;
    return false;
  }, [mode, synth1, synth2]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 20% 10%, #0d1b2a 0%, #0a0e17 50%, #060810 100%)",
      color: "#e6edf3", fontFamily: "'Outfit','Noto Sans TC',sans-serif",
      padding: "12px 10px", overflow: "auto",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Noto+Sans+TC:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#ffffff22;border-radius:3px}
        input[type=range]{-webkit-appearance:none;background:transparent;width:100%}
        input[type=range]::-webkit-slider-track{height:3px;background:#ffffff12;border-radius:2px}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#4dabf7;margin-top:-5px;cursor:pointer;box-shadow:0 0 8px #4dabf744}
        @keyframes liquidPulse{0%,100%{opacity:0.35;transform:scaleX(0.7)}50%{opacity:0.85;transform:scaleX(1)}}
        @keyframes gasFloat{0%{opacity:0;transform:translateY(4px)}15%{opacity:0.7;transform:translateY(0)}100%{opacity:0;transform:translateY(-16px)}}
        .el-liquid-bar{position:absolute;bottom:0;left:2px;right:2px;height:2.5px;border-radius:1px;animation:liquidPulse 2s ease-in-out infinite;pointer-events:none}
        .el-gas-p{position:absolute;border-radius:50%;pointer-events:none;animation:gasFloat 2s ease-out infinite;animation-fill-mode:backwards}
      `}</style>

      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 10 }}>
        <h1 style={{
          fontSize: "clamp(18px,3.5vw,32px)", fontWeight: 800, margin: 0, lineHeight: 1.2,
          background: "linear-gradient(135deg,#4dabf7,#9775fa,#f783ac)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: 2,
        }}>⚛ Elementum</h1>
        <p style={{ color: "#8b949e", fontSize: "clamp(9px,1.3vw,12px)", margin: "2px 0 0" }}>
          元素週期表實驗室 — Interactive Periodic Table Explorer
        </p>
      </div>

      {/* Mode Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 12 }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => {
            setMode(m.id); setHighlightCat(null); setSynth1(null); setSynth2(null);
          }} style={{
            background: mode === m.id ? "#ffffff15" : "#ffffff06",
            border: `1px solid ${mode === m.id ? "#4dabf766" : "#ffffff15"}`,
            borderRadius: 8, padding: "6px 14px", color: mode === m.id ? "#4dabf7" : "#8b949e",
            fontSize: 13, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
          }}>{m.icon} {m.label}</button>
        ))}
      </div>

      {/* Controls */}
      <div style={{
        maxWidth: 920, margin: "0 auto 10px",
        display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", alignItems: "center",
      }}>
        {(mode === "table" || mode === "heatmap") && (
          <input type="text" placeholder="搜尋元素..." value={search} onChange={e => setSearch(e.target.value)}
            style={{
              background: "#ffffff0a", border: "1px solid #ffffff20", borderRadius: 8,
              padding: "6px 12px", color: "#e6edf3", fontSize: 12, width: 200,
              outline: "none", fontFamily: "inherit",
            }}
          />
        )}
        {mode === "table" && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: "#8b949e" }}>🌡️</span>
            <input type="range" min={-273} max={6000} value={temp} onChange={e => setTemp(+e.target.value)} style={{ width: 130 }} />
            <span style={{ fontSize: 12, color: "#4dabf7", fontFamily: "'JetBrains Mono',monospace", minWidth: 60, textAlign: "right" }}>{temp}°C</span>
          </div>
        )}
        {mode === "heatmap" && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <select value={propKey} onChange={e => setPropKey(e.target.value)} style={{
              background: "#ffffff0a", border: "1px solid #ffffff20", borderRadius: 6,
              padding: "5px 8px", color: "#e6edf3", fontSize: 12, fontFamily: "inherit", outline: "none",
            }}>
              {Object.entries(PROP_INFO).map(([k, v]) =>
                <option key={k} value={k} style={{ background: "#0d1117" }}>{v.label}</option>
              )}
            </select>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 10, color: "#8b949e", fontFamily: "'JetBrains Mono',monospace" }}>{PROP_INFO[propKey].min}</span>
              <div style={{
                width: 100, height: 8, borderRadius: 4,
                background: `linear-gradient(90deg, rgb(${PROP_INFO[propKey].colorA}), rgb(${PROP_INFO[propKey].colorB}))`,
              }} />
              <span style={{ fontSize: 10, color: "#8b949e", fontFamily: "'JetBrains Mono',monospace" }}>
                {PROP_INFO[propKey].max}{PROP_INFO[propKey].unit ? ` ${PROP_INFO[propKey].unit}` : ""}
              </span>
            </div>
          </div>
        )}
        {mode === "timeline" && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", maxWidth: 500 }}>
            <span style={{ fontSize: 11, color: "#8b949e" }}>⏳</span>
            <input type="range" min={-9000} max={2025} value={timeYear} onChange={e => setTimeYear(+e.target.value)} style={{ flex: 1 }} />
            <span style={{ fontSize: 13, color: "#ffd43b", fontFamily: "'JetBrains Mono',monospace", minWidth: 90, textAlign: "right", fontWeight: 600 }}>
              {timeYear < 0 ? `${Math.abs(timeYear)} BC` : `${timeYear} AD`}
            </span>
            <span style={{
              padding: "2px 10px", borderRadius: 12, background: "#ffd43b22",
              border: "1px solid #ffd43b44", fontSize: 11, color: "#ffd43b",
              fontFamily: "'JetBrains Mono',monospace",
            }}>{discoveredCount}/118</span>
          </div>
        )}
      </div>

      {/* Synthesis Panel */}
      {mode === "synthesis" && (
        <SynthesisPanel el1={synth1} el2={synth2} onClear={() => { setSynth1(null); setSynth2(null); }} />
      )}

      {/* Category Legend (table mode) */}
      {mode === "table" && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "3px 8px", justifyContent: "center", marginBottom: 10, maxWidth: 920, margin: "0 auto 10px" }}>
          {Object.entries(CAT_LABELS).map(([cat, label]) => (
            <div key={cat} onClick={() => setHighlightCat(highlightCat === cat ? null : cat)} style={{
              display: "flex", alignItems: "center", gap: 3, cursor: "pointer",
              padding: "1px 7px", borderRadius: 10, transition: "all 0.2s",
              background: highlightCat === cat ? `${CAT_COLORS[cat].bg}33` : "transparent",
              border: `1px solid ${highlightCat === cat ? CAT_COLORS[cat].bg : "transparent"}`,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: 2, background: CAT_COLORS[cat].bg, boxShadow: `0 0 5px ${CAT_COLORS[cat].glow}66` }} />
              <span style={{ fontSize: 10, color: "#c9d1d9" }}>{label}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 10, marginLeft: 8, fontSize: 10, color: "#8b949e", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <span style={{ width: 10, height: 10, border: "1px solid #4dabf7", borderRadius: 2, background: "#4dabf722" }} />固態
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <span style={{ width: 10, height: 10, border: "1px solid #4dabf7", borderRadius: 2, background: "#4dabf722", position: "relative", overflow: "hidden" }}>
                <span className="el-liquid-bar" style={{ background: "#4dabf7" }} />
              </span>液態
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <span style={{ width: 10, height: 10, border: "1px dashed #4dabf7", borderRadius: 2, background: "#4dabf711" }} />氣態
            </span>
          </div>
        </div>
      )}

      {/* Periodic Table Grid */}
      <div style={{ overflowX: "auto", paddingBottom: 8 }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(18, minmax(34px, 1fr))",
          gridTemplateRows: "repeat(10, minmax(38px, auto))",
          gap: 2, maxWidth: 1100, margin: "0 auto", minWidth: 650,
        }}>
          {ELEMENTS.map(el => {
            const pos = getGridPos(el);
            return (
              <div key={el.z} style={{ gridRow: pos.row, gridColumn: pos.col }}>
                <ElementCell
                  el={el} temp={temp} mode={mode} propKey={propKey}
                  isFaded={isFaded(el)} isSelected={isSelected(el)}
                  onClick={handleCellClick}
                />
              </div>
            );
          })}
          <div style={{ gridRow: 9, gridColumn: "1/3", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 4 }}>
            <span style={{ fontSize: 9, color: "#f783ac66" }}>57-71</span>
          </div>
          <div style={{ gridRow: 10, gridColumn: "1/3", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 4 }}>
            <span style={{ fontSize: 9, color: "#da77f266" }}>89-103</span>
          </div>
        </div>
      </div>

      {/* Timeline era description */}
      {mode === "timeline" && (
        <div style={{ textAlign: "center", marginTop: 8, fontSize: 12, color: "#8b949e" }}>
          {getTimelineEra(timeYear)}
        </div>
      )}

      {/* Detail Panel Modal */}
      {selected && <DetailPanel el={selected} temp={temp} onClose={() => setSelected(null)} />}
    </div>
  );
}
