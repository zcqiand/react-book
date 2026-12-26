# React从入门到项目实践 - 代码清单

[English](README.md) | [日本語](README.ja.md) | 简体中文 | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## 关于本书

《React 从入门到项目实践》是一本基于 React 19 + TypeScript 的现代前端开发完全指南：从第一行代码出发，带你走到能独立交付企业级前端项目。全书技术栈锁定 React 19.x + TypeScript 5.x，路由用 React Router 7，状态管理讲透 Context + Zustand，样式用 Tailwind CSS 4，构建用 Vite，测试用 Vitest + React Testing Library，并覆盖 Server Components、Actions、use API、React Compiler 等 React 19 全新特性。

全书 42 章按四个学习弧线展开：基础篇建立「UI = f(state)」的组件化心智模型；进阶篇讲透 Hooks 核心（含 useEffect 闭包陷阱等分水岭内容）与 TypeScript 集成；综合能力篇攻克路由、状态选型、错误边界、性能优化与组件测试；项目实战篇完整交付两个企业级项目——建筑工程实验室管理系统与 SaaS 多租户多应用身份平台。每章都有可运行的交付成果，每个技术选型都附带适用场景与取舍分析。

如果你有基础 HTML/CSS 和少量 JavaScript 经验，希望系统掌握 React 并最终独立交付企业级项目，这本书适合你：无论是准备进入或刚转入前端的求职者、工作中被要求补齐 React 的工程师、在 React 18 及更早版本项目里想升级到 React 19 的开发者，还是需要一个人完成从开发到部署全流程的独立开发者与小团队。

## 本书特点

**第一，决策框架驱动。** 每个技术选型——useState / useReducer / Zustand、CSR / SSR / RSC、样式与测试方案——都给出「什么时候用、为什么」的判断标准，学完面对任何选型都有自己的依据，而不是死记最佳实践。

**第二，反例驱动教学。** 基础部分每章必有反例：先展示错误写法并运行报错，再标注关键行讲透为什么错，最后给出正确写法，帮读者在踩坑之前建立工程直觉。

**第三，TypeScript First。** 从第 4 章起代码即使用 TypeScript 类型标注，第 16 章系统讲解泛型组件、satisfies 运算符等完整体系，类型思维贯穿全书而非附录式补充。

**第四，两个企业级实战项目。** 卷四的两个案例与真实工作任务同量级——实验室管理系统覆盖检测流程引擎与测试交付，SaaS 多租户多应用身份平台覆盖多租户、RBAC 与 SSO——学完即拥有两份能写进简历的作品集。

## 案例仓库

| 仓库名 | 说明 |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | React 19.2 + TypeScript 5.7 + Vite 8.2 工程，React Router 7.9 路由，React Query 5 + Context 状态管理，orval 生成的 axios client（OpenAPI）数据层，shadcn/ui + Tailwind 4 语义 token 界面，Vitest 4 + RTL 测试，后端 env 驱动单 URL |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | React 19 + TypeScript 5.7 + Vite 6 工程，React Router 7 路由，React Query 5 + Context 状态管理，orval 生成的 axios client（OpenAPI）数据层，shadcn/ui + Tailwind 4 语义 token 界面，Vitest 2.1 + RTL 测试，MSW 2.7 接口 Mock |

> 配套案例仓库为独立可跑工程，已冻结 tag，含完整测试与 CI，clone 即跑。

## 代码清单说明

本书所有代码清单均收录于本目录，对应书稿中「代码清单 N-M」标题块。

### 运行环境

```bash
# 本仓代码清单为 .tsx/.ts 片段，需 Node.js 18+ 与 npm；建议放进 Vite 工程运行
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# 将本仓 src/ 下对应的代码清单文件复制进 src/ 后，启动开发服务器查看效果
npm run dev
```

### 目录结构

```
src/
├── 代码清单1-* … 代码清单41-*   # 第 1-41 章，共 352 个清单文件（命名「代码清单N-M_ 描述.扩展名」）
└── extracted_code_manifest.json   # 全部清单索引（title/lang/chapter_file/line/extracted_file/source）
```
