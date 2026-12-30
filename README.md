# React: From Basics to Real-World Projects - Code Listings

## 📖 Buy the Book · 购买本书

This repository is the companion code for the book. All editions & purchase links: **[https://author.xiangru.uk/books/react](https://author.xiangru.uk/books/react)**

- Kindle (English): https://www.amazon.com/dp/B0HS1FHJ64
- Kindle (日本語): https://www.amazon.co.jp/dp/B0HS1247NS
- Kindle（繁體中文）: https://www.amazon.com/dp/B0H5DGZM5B
- Paperback (English): https://www.amazon.com/dp/B0HR6C3FP6
- Paperback (日本語): https://www.amazon.co.jp/dp/B0HRB53866

English | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | [Español](README.es.md)

## About This Book

*React: From Basics to Real-World Projects* is a complete, modern guide to front-end development built on React 19 + TypeScript. Starting from the very first line of code, it takes you all the way to independently shipping enterprise-grade front-end projects. The technology stack is locked to React 19.x + TypeScript 5.x throughout, with React Router 7 for routing, a thorough treatment of Context + Zustand for state management, Tailwind CSS 4 for styling, Vite for builds, and Vitest + React Testing Library for testing — plus full coverage of React 19's new capabilities, including Server Components, Actions, the `use` API, and the React Compiler.

The 42 chapters unfold along four learning arcs. The fundamentals arc builds the "UI = f(state)" component-based mental model. The intermediate arc covers the core Hooks in depth (including watershed topics such as the useEffect closure trap) and TypeScript integration. The comprehensive-skills arc tackles routing, state-management selection, error boundaries, performance optimization, and component testing. The project arc delivers two enterprise-grade projects end to end — a construction-engineering laboratory management system and a SaaS multi-tenant, multi-application identity platform. Every chapter produces runnable output, and every technology choice comes with a discussion of when it fits and what trade-offs it involves.

If you know basic HTML/CSS and a little JavaScript, and you want to master React systematically until you can deliver enterprise-grade projects on your own, this book is for you: job seekers preparing to enter or recently moved into front-end work, engineers asked to pick up React on the job, developers on React 18 or earlier codebases who want to upgrade to React 19, and independent developers or small teams who need to handle the entire development-to-deployment pipeline solo.

## Highlights

**First, decision frameworks over recipes.** For every technology choice — useState / useReducer / Zustand, CSR / SSR / RSC, styling and testing approaches — the book gives you explicit criteria for "when to use it and why," so that once you finish, you can justify your own decisions on any selection instead of memorizing best practices.

**Second, counterexample-driven teaching.** Every fundamentals chapter includes counterexamples: it first shows incorrect code and runs it to demonstrate the failure, then annotates the key lines to explain exactly why it is wrong, and finally presents the correct version — building engineering intuition before you step into the pit.

**Third, TypeScript First.** Code carries TypeScript type annotations from Chapter 4 onward, and Chapter 16 covers the complete type system — generic components, the `satisfies` operator, and more. Type-driven thinking runs through the entire book rather than appearing as an appendix-style add-on.

**Fourth, two enterprise-grade capstone projects.** The two case studies in Part 4 are on par with real-world work assignments — the laboratory management system covers an inspection workflow engine and test delivery, while the SaaS multi-tenant, multi-application identity platform covers multi-tenancy, RBAC, and SSO. When you finish, you will have two portfolio pieces you can put on your resume.

## Example Repositories

| Repository | Description |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | A React 19.2 + TypeScript 5.7 + Vite 8.2 project with React Router 7.9 routing, React Query 5 + Context state management, an orval-generated axios client (OpenAPI) data layer, a shadcn/ui + Tailwind 4 semantic-token UI, Vitest 4 + RTL tests, and a single env-driven backend URL |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | A React 19 + TypeScript 5.7 + Vite 6 project with React Router 7 routing, React Query 5 + Context state management, an orval-generated axios client (OpenAPI) data layer, a shadcn/ui + Tailwind 4 semantic-token UI, Vitest 2.1 + RTL tests, and MSW 2.7 for API mocking |

> The companion example repositories are standalone, runnable projects with frozen tags, complete test suites, and CI — clone and run.

## About the Code Listings

All code listings from the book are collected in this directory, matching the "Code Listing N-M" titled blocks in the manuscript.

### Running Environment

```bash
# The code listings in this repository are .tsx/.ts snippets and require Node.js 18+ and npm; it is recommended to run them inside a Vite project
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# Copy the corresponding listing files from this repository's src/ into src/, then start the dev server to see the results
npm run dev
```

### Directory Structure

```
src/
├── 代码清单1-* … 代码清单41-*   # Chapters 1-41, 352 listing files in total (named "代码清单N-M_ 描述.扩展名")
└── extracted_code_manifest.json   # Index of all listings (title/lang/chapter_file/line/extracted_file/source)
```
