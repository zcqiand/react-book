# React基礎から実プロジェクトまで - コードリスト

[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語

[简体中文](README.md) | [繁體中文](README.zh-TW.md) | [English](README.en.md) | 日本語

## 本書について

『React 基礎から実プロジェクトまで』は、React 19 + TypeScript をベースにしたモダンフロントエンド開発の完全ガイドです。最初の 1 行のコードから出発し、エンタープライズ級のフロントエンドプロジェクトを独自に納品できるレベルまで読者を導きます。全書の技術スタックは React 19.x + TypeScript 5.x に固定し、ルーティングは React Router 7、状態管理は Context + Zustand を徹底解説、スタイリングは Tailwind CSS 4、ビルドは Vite、テストは Vitest + React Testing Library を使用し、さらに Server Components、Actions、use API、React Compiler といった React 19 の新機能までカバーします。

全 42 章は 4 つの学習アークで構成しています。基礎編では「UI = f(state)」というコンポーネント化のメンタルモデルを構築し、発展編では Hooks の核心（useEffect のクロージャーの罠といった分水嶺となる内容を含む）と TypeScript の統合を徹底解説します。総合能力編ではルーティング、状態管理の選定、エラーバウンダリ、パフォーマンス最適化、コンポーネントテストを攻略し、プロジェクト実践編では建築エンジニアリング検体管理システムと SaaS マルチテナント・マルチアプリケーション認証プラットフォームという 2 つのエンタープライズ級プロジェクトを完全に納品します。各章には実行可能な成果物があり、すべての技術選定には適用シーンとトレードオフの分析を付しています。

基礎レベルの HTML/CSS と少しの JavaScript の経験があり、React を体系的に習得して最終的にエンタープライズ級プロジェクトを独自に納品できるようになりたい方に、本書は最適です。フロントエンドへの転職を準備中・したばかりの求職者、業務で React の習得を求められているエンジニア、React 18 以前のプロジェクトを React 19 にアップグレードしたい開発者、そして開発からデプロイまでの全工程を一人で担う必要がある個人開発者や小規模チームにとって役立つ一冊です。

## 本書の特長

**第一に、意思決定フレームワーク駆動です。** すべての技術選定——useState / useReducer / Zustand、CSR / SSR / RSC、スタイリングとテストの方式——について、「いつ使うか、なぜ使うのか」という判断基準を示します。学び終えたときには、ベストプラクティスを暗記するのではなく、どんな選定にも自分自身の根拠を持って臨めます。

**第二に、反例駆動の教学方式です。** 基礎パートの各章には必ず反例を用意しました。誤った書き方を示して実際にエラーを実行で確認し、次に重要な行に注釈を付けてなぜ間違っているのかを徹底的に解説し、最後に正しい書き方を提示します。読者が落とし穴に踏む前にエンジニアリングの直感を養えます。

**第三に、TypeScript First です。** 第 4 章以降のコードは TypeScript の型アノテーションを使用し、第 16 章ではジェネリックコンポーネントや satisfies 演算子などを体系的に解説します。型の思考が付録的な補足ではなく、全書を貫きます。

**第四に、2 つのエンタープライズ級実戦プロジェクトです。** 巻四の 2 つのケースは実際の業務タスクと同等の規模です——検体管理システムは検査プロセスエンジンとテスト納品をカバーし、SaaS マルチテナント・マルチアプリケーション認証プラットフォームはマルチテナント、RBAC、SSO をカバーします。学び終えたときには、履歴書に書ける 2 つのポートフォリオが手に入ります。

## サンプルリポジトリ

| リポジトリ名 | 説明 |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | React 19.2 + TypeScript 5.7 + Vite 8.2 プロジェクト。React Router 7.9 ルーティング、React Query 5 + Context による状態管理、orval 生成の axios クライアント（OpenAPI）データ層、shadcn/ui + Tailwind 4 セマンティック token の UI、Vitest 4 + RTL テスト、バックエンドは env 駆動の単一 URL |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | React 19 + TypeScript 5.7 + Vite 6 プロジェクト。React Router 7 ルーティング、React Query 5 + Context による状態管理、orval 生成の axios クライアント（OpenAPI）データ層、shadcn/ui + Tailwind 4 セマンティック token の UI、Vitest 2.1 + RTL テスト、MSW 2.7 による API モック |

> 同梱のサンプルリポジトリは独立して実行可能なプロジェクトで、タグをフリーズ済みです。完全なテストと CI を含み、clone すればすぐに動かせます。

## コードリストについて

本書のすべてのコードリストは本ディレクトリに収録されており、原稿中の「代码清单 N-M」の見出しブロックに対応しています。

### 実行環境

```bash
# 本リポジトリのコードリストは .tsx/.ts スニペットです。Node.js 18+ と npm が必要です。Vite プロジェクトに入れて実行することを推奨します
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# 本リポジトリの src/ 配下から該当するコードリストファイルを src/ にコピーした後、開発サーバーを起動して動作を確認します
npm run dev
```

### ディレクトリ構成

```
src/
├── 代码清单1-* … 代码清单41-*   # 第 1-41 章、合計 357 個のリストファイル（命名は「代码清单N-M_ 説明.拡張子」）
└── extracted_code_manifest.json   # 全リストのインデックス（title/lang/chapter_file/line/extracted_file/source）
```
