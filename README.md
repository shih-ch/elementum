# ⚛ Elementum — 元素週期表實驗室

**Interactive Periodic Table Explorer**

以 React + Three.js 打造的互動式元素週期表 Web App，涵蓋 118 個元素的完整資料，提供四種探索模式與 3D 電子軌域視覺化，適合化學學習與教學使用。

> **Demo**: [https://shih-ch.github.io/elementum](https://shih-ch.github.io/elementum)

---

## 功能特色

### 四大模式

| 模式 | 說明 |
|---|---|
| **⚗️ 週期表** | 溫度滑桿 (-273°C ~ 6000°C) 即時控制物態顯示，分類篩選與搜尋 |
| **🌡️ 熱力圖** | 電負度 / 原子半徑 / 游離能 / 熔點 四種性質漸層色彩映射 |
| **🧪 合成** | 點選兩個元素，查看已知化合物（35 種常見化合物資料庫） |
| **⏳ 時光軸** | 9000 BC → 2025 AD，回溯元素發現歷史 |

### 互動功能

- **物態動態效果** — 固態靜止 / 液態底部脈衝光條 / 氣態粒子飄散 + 虛線邊框
- **3D 軌域視覺化** — 以 Three.js 點雲渲染 s / p / d / f 四種軌域機率密度分佈
- **Aufbau 電子填充動畫** — 依 Aufbau 原則逐步填入，↑↓ 箭頭顯示自旋配對
- **元素詳情面板** — 點擊任一元素展開完整性質卡片（含 3D 軌域 + 電子配置圖）
- **分類篩選** — 鹼金屬、過渡金屬、稀有氣體等 10 種分類一鍵高亮
- **即時搜尋** — 支援符號、英文名、中文名、原子序搜尋

---

## 技術棧

| 技術 | 版本 | 用途 |
|---|---|---|
| [React](https://react.dev) | 18.3 | UI 框架 |
| [Vite](https://vite.dev) | 5.4 | 建置工具 |
| [Three.js](https://threejs.org) | r160 | 3D 電子軌域渲染 |

---

## 安裝與使用

### 環境需求

- Node.js 18+
- npm 9+

### 安裝

```bash
git clone https://github.com/shih-ch/elementum.git
cd elementum
npm install
```

### 開發

```bash
npm run dev
```

瀏覽器開啟 [http://localhost:3000](http://localhost:3000)

### 建置

```bash
npm run build
```

產出檔案位於 `dist/` 目錄。

### 預覽建置結果

```bash
npm run preview
```

---

## 專案結構

```
elementum/
├── index.html                    # 入口 HTML
├── vite.config.js                # Vite 設定
├── package.json
└── src/
    ├── main.jsx                  # React 入口
    ├── App.jsx                   # 主元件 — 四模式切換與狀態管理
    ├── utils.js                  # 工具函數
    ├── data/
    │   ├── elements.js           # 118 元素 + 35 化合物資料
    │   └── constants.js          # 顏色、熱力圖、模式定義
    └── components/
        ├── ElementCell.jsx       # 週期表格子（含物態動畫）
        ├── DetailPanel.jsx       # 元素詳情彈窗
        ├── OrbitalViewer.jsx     # Three.js 3D 軌域點雲
        ├── AufbauDiagram.jsx     # 電子填充動畫圖
        └── SynthesisPanel.jsx    # 元素合成反應面板
```

---

## 元素資料欄位

每個元素包含 19 個屬性：

| 欄位 | 說明 | 範例 |
|---|---|---|
| `z` | 原子序 | `1` |
| `sym` | 元素符號 | `"H"` |
| `name` | 英文名 | `"Hydrogen"` |
| `cn` | 中文名 | `"氫"` |
| `mass` | 原子量 (u) | `1.008` |
| `cat` | 分類 | `"nonmetal"` |
| `mp` / `bp` | 熔點 / 沸點 (°C) | `-259.16` / `-252.87` |
| `den` | 密度 (g/cm³) | `0.00009` |
| `ec` | 電子配置 | `"1s¹"` |
| `g` / `p` | 族 / 週期 | `1` / `1` |
| `bl` | 區塊 | `"s"` |
| `yr` | 發現年份 | `1766` |
| `en` | 電負度 (Pauling) | `2.20` |
| `ar` | 原子半徑 (pm) | `53` |
| `ie` | 游離能 (kJ/mol) | `1312` |
| `shells` | 電子殼層配置 | `[1]` |

---

## 參考資料

- **[IUPAC](https://iupac.org/)** — 元素命名、原子量標準
- **[PubChem](https://pubchem.ncbi.nlm.nih.gov/)** — 物理化學性質數據
- **[WebElements](https://www.webelements.com/)** — 元素百科資料庫
- **[Wikipedia: List of chemical elements](https://en.wikipedia.org/wiki/List_of_chemical_elements)** — 綜合參考
- **[Ptable](https://ptable.com/)** — 互動週期表設計參考

---

## 授權

MIT License
