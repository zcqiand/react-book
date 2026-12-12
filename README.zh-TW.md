# React從入門到專案實踐 - 程式碼清單

[English](README.md) | [简体中文](README.zh-CN.md) | 繁體中文 | [日本語](README.ja.md)

[简体中文](README.md) | 繁體中文 | [English](README.en.md) | [日本語](README.ja.md)

## 關於本書

《React 從入門到專案實踐》是一本基於 React 19 + TypeScript 的現代前端開發完全指南：從第一行程式碼出發，帶你走到能獨立交付企業級前端專案。全書技術棧鎖定 React 19.x + TypeScript 5.x，路由用 React Router 7，狀態管理講透 Context + Zustand，樣式用 Tailwind CSS 4，構建用 Vite，測試用 Vitest + React Testing Library，並覆蓋 Server Components、Actions、use API、React Compiler 等 React 19 全新特性。

全書 42 章按四個學習弧線展開：基礎篇建立「UI = f(state)」的元件化心智模型；進階篇講透 Hooks 核心（含 useEffect 閉包陷阱等分水嶺內容）與 TypeScript 整合；綜合能力篇攻克路由、狀態選型、錯誤邊界、效能最佳化與元件測試；專案實戰篇完整交付兩個企業級專案——建築工程實驗室管理系統與 SaaS 多租戶多應用身份平臺。每章都有可執行的交付成果，每個技術選型都附帶適用場景與取捨分析。

如果你有基礎 HTML/CSS 和少量 JavaScript 經驗，希望系統掌握 React 並最終獨立交付企業級專案，這本書適合你：無論是準備進入或剛轉入前端的求職者、工作中被要求補齊 React 的工程師、在 React 18 及更早版本專案裡想升級到 React 19 的開發者，還是需要一個人完成從開發到部署全流程的獨立開發者與小團隊。

## 本書特點

**第一，決策框架驅動。** 每個技術選型——useState / useReducer / Zustand、CSR / SSR / RSC、樣式與測試方案——都給出「什麼時候用、為什麼」的判斷標準，學完面對任何選型都有自己的依據，而不是死記最佳實踐。

**第二，反例驅動教學。** 基礎部分每章必有反例：先展示錯誤寫法並執行報錯，再標註關鍵行講透為什麼錯，最後給出正確寫法，幫讀者在踩坑之前建立工程直覺。

**第三，TypeScript First。** 從第 4 章起程式碼即使用 TypeScript 型別標註，第 16 章系統講解泛型元件、satisfies 運算子等完整體系，型別思維貫穿全書而非附錄式補充。

**第四，兩個企業級實戰專案。** 卷四的兩個案例與真實工作任務同量級——實驗室管理系統覆蓋檢測流程引擎與測試交付，SaaS 多租戶多應用身份平臺覆蓋多租戶、RBAC 與 SSO——學完即擁有兩份能寫進簡歷的作品集。

## 案例倉庫

| 倉庫名 | 說明 |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | React 19.2 + TypeScript 5.7 + Vite 8.2 工程，React Router 7.9 路由，React Query 5 + Context 狀態管理，orval 生成的 axios client（OpenAPI）資料層，shadcn/ui + Tailwind 4 語義 token 介面，Vitest 4 + RTL 測試，後端 env 驅動單 URL |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | React 19 + TypeScript 5.7 + Vite 6 工程，React Router 7 路由，React Query 5 + Context 狀態管理，orval 生成的 axios client（OpenAPI）資料層，shadcn/ui + Tailwind 4 語義 token 介面，Vitest 2.1 + RTL 測試，MSW 2.7 介面 Mock |

> 配套案例倉庫為獨立可跑工程，已凍結 tag，含完整測試與 CI，clone 即跑。

## 程式碼清單說明

本書所有程式碼清單均收錄於本目錄，對應書稿中「程式碼清單 N-M」標題塊。

### 執行環境

```bash
# 本仓代码清单为 .tsx/.ts 片段，需 Node.js 18+ 与 npm；建议放进 Vite 工程运行
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# 将本仓 src/ 下对应的代码清单文件复制进 src/ 后，启动开发服务器查看效果
npm run dev
```

### 目錄結構

```
src/
├── 代码清单1-* … 代码清单41-*   # 第 1-41 章，共 357 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```
