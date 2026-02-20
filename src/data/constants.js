// Category colors
export const CAT_COLORS = {
  "alkali-metal":   { bg: "#ff6b6b", glow: "#ff6b6b" },
  "alkaline-earth": { bg: "#ffa94d", glow: "#ffa94d" },
  "transition":     { bg: "#ffd43b", glow: "#ffd43b" },
  "post-transition":{ bg: "#69db7c", glow: "#69db7c" },
  "metalloid":      { bg: "#38d9a9", glow: "#38d9a9" },
  "nonmetal":       { bg: "#4dabf7", glow: "#4dabf7" },
  "noble-gas":      { bg: "#9775fa", glow: "#9775fa" },
  "lanthanide":     { bg: "#f783ac", glow: "#f783ac" },
  "actinide":       { bg: "#da77f2", glow: "#da77f2" },
  "unknown":        { bg: "#868e96", glow: "#868e96" },
};

// Category labels (Chinese)
export const CAT_LABELS = {
  "alkali-metal":   "鹼金屬",
  "alkaline-earth": "鹼土金屬",
  "transition":     "過渡金屬",
  "post-transition":"後過渡金屬",
  "metalloid":      "類金屬",
  "nonmetal":       "非金屬",
  "noble-gas":      "稀有氣體",
  "lanthanide":     "鑭系",
  "actinide":       "錒系",
  "unknown":        "未知",
};

// Heatmap property configs
export const PROP_INFO = {
  en: { label: "電負度 Electronegativity", unit: "", min: 0.7, max: 4.0, colorA: [40,80,200], colorB: [255,60,60] },
  ar: { label: "原子半徑 Atomic Radius", unit: "pm", min: 30, max: 350, colorA: [60,180,255], colorB: [255,100,40] },
  ie: { label: "游離能 Ionization Energy", unit: "kJ/mol", min: 370, max: 2400, colorA: [100,220,100], colorB: [220,50,220] },
  mp: { label: "熔點 Melting Point", unit: "°C", min: -273, max: 3500, colorA: [80,140,255], colorB: [255,80,40] },
};

// Aufbau filling order
export const AUFBAU_ORDER = [
  "1s","2s","2p","3s","3p","4s","3d","4p","5s","4d","5p",
  "6s","4f","5d","6p","7s","5f","6d","7p"
];

export const ORBITAL_MAX = { s: 2, p: 6, d: 10, f: 14 };

// Mode definitions
export const MODES = [
  { id: "table",     icon: "⚗️", label: "週期表" },
  { id: "heatmap",   icon: "🌡️", label: "熱力圖" },
  { id: "synthesis",  icon: "🧪", label: "合成" },
  { id: "timeline",  icon: "⏳", label: "時光軸" },
];
