# [React 从入门到项目实践](https://www.amazon.com/dp/B0H5DGZM5B)  - 代码清单

> **本书配套代码示例库** — 从章节中提取的完整可运行代码片段索引

## 关于本书

React 19 是 2019 年 Hooks 引入以来最大的 API 变革——Actions、useOptimistic、useFormStatus、use() 等新范式重塑了前端工程的写法。与此同时，中文 React 书籍长达八年停留在 React 16-18 时代，市面上几乎找不到一本覆盖 React 19 + TypeScript + 现代工程栈的系统性指南。

本书基于 React 19 + TypeScript + Vite 6 + React Router 7 + Zustand 5 + Tailwind 4，从零基础带到独立交付企业级项目，帮助读者不仅掌握 React 的操作能力，更建立前端工程化的系统思维。

## 本书特点

**第一，两个完整可跑的企业级案例。** 卷四交付检测管理系统（认证/流程/报告）和 SaaS 身份平台（多租户/RBAC/SSO）两个真实项目，配套两个 tag 过的可跑代码仓（见下文「配套案例仓库」）。

**第二，决策框架驱动。** 每个技术选型都给「什么时候用 / 为什么」的判断标准——useState vs useReducer vs Zustand、CSR vs SSR vs RSC，不是死记最佳实践。

**第三，React 19 前沿全覆盖。** Actions、useOptimistic、use()、Server Components 等新范式都有专题讲解。

**第四，反例驱动教学。** 基础部分先展示错误写法、再讲透为什么错，帮助读者建立工程直觉。

## 谁应该读这本书

如果你有少量 JavaScript 经验，希望系统掌握 React 并最终能独立交付企业级前端项目，这本书适合你。你可能是：

- 在互联网公司工作的前端工程师，希望建立完整的 React 19 + TypeScript 知识体系
- 独立开发者或小团队成员，需要一个人完成从前端到部署的全流程
- 从 Vue / 类组件 / jQuery 迁移过来的转型工程师

## 代码清单说明

本目录包含从书籍章节中提取的 **399** 个代码片段文件，涵盖 React 19 + TypeScript 全栈开发核心知识点。

### 📊 代码统计

- **总块数**: 399 个
- **涉及章节**: 第 1-42 章（卷一至卷四）

### 📋 按编程语言分类

| 语言 | 块数 | 说明 |
|------|------|------|
| tsx | 348 | React 组件 |
| typescript | 18 | 类型定义 |
| ts | 12 | 类型定义 |
| text | 5 | 输出/目录树/示意 |
| bash | 5 | 命令/脚本 |
| html | 3 | HTML |
| json | 3 | 配置 |
| nginx | 2 | Nginx 配置 |
| javascript | 1 | JS 示例 |
| dockerfile | 1 | Docker |
| yaml | 1 | CI/配置 |

### 📂 章节覆盖

- **第 1-9 章**: 基础篇——React 心智模型、JSX、Props、样式
- **第 10-18 章**: 进阶篇——Hooks 核心、TypeScript
- **第 19-28 章**: 综合能力篇——路由、状态、测试、React 19 新范式
- **第 29-42 章**: 项目实战篇——两个企业级案例

### 🗂️ 配套案例仓库

本书两个配套案例均为**独立可运行**的完整项目，代码即书正文对应的真实实现（已 tag、全量测试真绿，clone 即跑）：

| 案例 | 技术栈 | 仓库地址 |
|------|--------|---------|
| 检测管理系统 | react 19.x / typescript 5.x / vite 6.x / router React Router 7.x / state_management Zustand 5.x / styling Tailwind CSS 4.x / testing Vitest 2 + React Testing Library + jsdom / mock MSW 2.x / node 20 LTS | [lab-management-system](https://github.com/zcqiand/lab-management-system) @ v2.0-001 |
| SaaS 身份平台 | react 19.x / typescript 5.x / vite 6.x / router React Router 7.x / state_management Zustand 5.x / styling Tailwind CSS 4.x / testing Vitest 2 + React Testing Library + jsdom / mock MSW 2.x / http axios 1.x / virtual_scroll react-window 1.8 / monitoring @sentry/react 8 + web-vitals 4 / node 20 LTS | [saas-identity-platform](https://github.com/zcqiand/saas-identity-platform) @ v1.2-001 |

本目录（react-book）是**章节代码摘录的索引**；上面的案例仓才是**完整可跑工程**。读者想看真实实现请去案例仓。

## 如何使用代码

每个代码文件都是从对应章节提取的代码片段，文件名格式为 `代码清单{章号}-{序号}_{描述}.{扩展名}`。

## 重新生成 src/

```bash
python .claude/scripts/extract_code.py output/xr-know-001
```

## 配套资源

- **读者交流**: 1282301776@qq.com

## ⚠️ 注意事项

1. **代码版本**: 基于 React 19.x，API 可能随版本更新
2. **依赖安装**: 完整项目运行请参考各案例仓库的 README
3. **安全审查**: 生产环境使用前请审查代码，特别是认证和权限部分

---

**最后更新**: 2026年07月08日
**书籍版本**: React 19 + TypeScript
**代码来源**: [../chapters](../chapters/)
