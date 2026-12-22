# 如果我是經理人｜MVP

## 啟動方式

需求：Node.js 18+、npm。

```bash
npm install
npm run dev
```

建置正式靜態檔：

```bash
npm run build
npm run preview
```

## 專案結構

- `src/data/capsules.js`：20 組盲測時間膠囊、六種匿名市場原型及 Mock 報酬／MDD。
- `src/logic/scoring.js`：風報比評分純函式與稱號判定。
- `src/logic/fundMatch.js`：三維度 DNA 距離配對。
- `src/storage/audit.js`：localStorage 稽核快照、JSON／CSV 匯出。
- `src/App.jsx`：四階段互動流程及 RWD 介面。

## 重要說明

目前所有績效數據、常模百分位、基金類型與相似度皆為示範用 Mock，不代表任何基金或指數的實際績效。基金名稱為類型方向示意，正式上線前應由研究、法遵及產品單位確認資料授權、基金清單、計算基準、行銷文案與導流網址。`localStorage` 僅適合 MVP 本機稽核展示，不具備伺服器端不可竄改性；正式環境應改由後端簽章、權限控管及稽核資料庫保存。
