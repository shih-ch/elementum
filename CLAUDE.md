# Elementum — 元素週期表實驗室

## 專案概述
**Elementum** 是一個互動式元素週期表 Web App，包含四大模式和 3D 軌域視覺化。

## 技術棧
- **框架**: React 18 + Vite
- **3D 渲染**: Three.js (r160) — 用於電子軌域雲視覺化
- **語言**: 中英雙語介面，主要 UI 為繁體中文

## 專案結構
```
src/
├── main.jsx                  # React 入口
├── App.jsx                   # 主元件，管理四個模式切換與狀態
├── utils.js                  # 工具函數 (grid位置、物態判定、Aufbau填充、色彩插值)
├── data/
│   ├── elements.js           # 118 元素完整資料 + 35 種常見化合物
│   └── constants.js          # 顏色配置、性質熱力圖定義、模式定義
└── components/
    ├── ElementCell.jsx       # 週期表格子元件 (支援熱力圖/分類/物態顯示)
    ├── DetailPanel.jsx       # 元素詳情彈窗 (整合軌域3D + Aufbau)
    ├── OrbitalViewer.jsx     # Three.js 3D 軌域點雲渲染
    ├── AufbauDiagram.jsx     # 電子填充動畫圖
    └── SynthesisPanel.jsx    # 元素合成反應面板
```

## 四大模式
1. **⚗️ 週期表** — 溫度滑桿控制物態、分類篩選、搜尋
2. **🌡️ 熱力圖** — 電負度/原子半徑/游離能/熔點 漸層色彩地圖
3. **🧪 合成** — 點選兩個元素，查看已知化合物
4. **⏳ 時光軸** — 從 9000BC 到 2025AD 的元素發現歷史

## 開發指令
```bash
npm install
npm run dev     # 開發伺服器 localhost:3000
npm run build   # 生產建置
```

## 待開發功能 (TODO)
- [ ] 整合完整量子軌域 3D 視覺化 (連接現有 Three.js 軌域專案)
- [ ] 新增更多化合物資料與反應方程式平衡
- [ ] 新增光譜指紋模式 (每個元素的特徵發射光譜)
- [ ] 新增 Bohr 模型動態圖 (hover 時浮現電子殼層)
- [ ] 響應式設計優化 (手機版)
- [ ] 新增元素性質比較功能 (選兩個元素並排比較)
- [ ] i18n 國際化 (中/英切換)
- [ ] 深色/淺色主題切換
- [ ] 匯出 PDF 功能

## 元素資料欄位說明
```
z    = 原子序  |  sym = 符號  |  cn = 中文名  |  mass = 原子量
cat  = 分類    |  mp  = 熔點°C|  bp  = 沸點°C |  den  = 密度
ec   = 電子配置|  g   = 族    |  p   = 週期   |  bl   = 區塊(s/p/d/f)
yr   = 發現年  |  en  = 電負度|  ar  = 原子半徑|  ie   = 游離能
shells = 電子殼層配置
```
