# 業務アプリサンプル（bulletproof-react 構成版）

大規模な業務アプリを想定した、React の標準的な構成のサンプルです。
フォルダ構成とライブラリ選定は [bulletproof-react](https://github.com/alan2207/bulletproof-react) の考え方に沿っています。

## ドキュメント

- [CRUDの流れ（画面 → DB）](docs/01-crud-flow.md)
- [バリデーション](docs/02-validation.md)
- [dirty（未保存の変更）と離脱時の処理](docs/03-dirty-handling.md)

## 動かし方
前提: Node.js 24 以上（LTS）

```bash
npm install
npm run dev
```

これで API サーバー（http://localhost:3001）と画面（http://localhost:5173）が同時に起動します。
ブラウザで http://localhost:5173 を開いてください。
個別に起動する場合は `npm run dev:server` / `npm run dev:client` です。

## データについて

データは **Postgres** で持ちます。別途 DB サーバーを用意しなくて済むよう、
Node プロセスの中で実物の PostgreSQL（WASM 版）を起動する **PGlite** を使っています（`server/db.ts`）。

- 起動時に毎回、テーブルを作り直して seed データ（案件8件・取引先3社）を投入します。
  つまり **再起動するとデータは初期状態に戻ります**
- 本物の PostgreSQL に替える場合は、`server/db.ts` の接続層を `pg`（node-postgres）の
  Pool に差し替えるだけで、SQL はほぼそのまま使えます

### データの持ち方は2モード（環境変数 `VITE_DATA_MODE` で切替）

- `http`（既定）：上記の通り、API サーバー（Express + Postgres）経由
- `local`：**ブラウザ内蔵の Postgres**（PGlite をブラウザで実行）。SQL と seed はサーバー版と同一。
  GitHub Pages のような静的ホスティングではサーバーが置けないため、このモードでビルドすると
  Pages でも Postgres のあるアプリとして動作する。データはブラウザごとに独立し、開くたびに seed から作り直す

```bash
# GitHub Pages 用ビルドの例
VITE_DATA_MODE=local npx vite build --base=/reactsample/
```

## 画面

- ダッシュボード（件数・金額・ステータス別集計、最近の案件）
- 案件一覧（キーワード検索・ステータス絞り込み）、詳細、登録、編集、削除
- 取引先一覧

データは API サーバー（`server/`、Express + Postgres）から取得します（下記「データについて」）。

## フォルダ構成（bulletproof-react 型）

```
server/           # API サーバー（フロントとは独立した関心事として分離）
├── index.ts      # Express のエンドポイント（/api/cases, /api/clients）
└── db.ts         # Postgres（PGlite）の初期化と seed 投入
src/
├── app/          # アプリの組み立て層
│   ├── provider.tsx   # QueryClient / テーマ等の Provider 合成
│   ├── router.tsx     # ルーティング定義
│   ├── layout.tsx     # 共通レイアウト（ヘッダー＋サイドメニュー）
│   └── routes/        # 画面（ルート）コンポーネント。feature の部品を組み合わせる
├── components/   # feature をまたぐ共通部品（確認ダイアログ、状態表示、チップ等）
├── config/       # 全体設定の置き場
├── features/     # 業務機能ごとのモジュール ← コードの大半はここ
│   ├── cases/        # 案件
│   │   ├── api/          # API通信と TanStack Query フック
│   │   ├── components/   # この feature 専用の部品（フォーム、一覧表、絞り込みバー）
│   │   ├── stores/       # この feature のクライアント状態（Zustand）
│   │   ├── types/        # 型と Zod スキーマ
│   │   └── index.ts      # 公開API（他はここ経由でのみ import する）
│   ├── clients/  # 取引先
│   └── dashboard/ # ダッシュボード用部品
├── hooks/        # 共有フックの置き場
├── lib/          # ライブラリの初期化（query-client）と API 呼び出しの共通処理
├── stores/       # アプリ全体のUI状態（Zustand：サイドバー開閉）
├── types/        # 共有の型の置き場
└── utils/        # 共有ユーティリティ（金額・日付の整形）
```

### 依存のルール

- `app` は `features` と共通部品を使ってよい
- `features` 同士は、相手の `index.ts`（公開API）経由でのみ import する。内部ファイルへの直接 import はしない
- `components` や `lib` などの共通層は、特定の feature に依存しない

## ライブラリと役割分担

| ライブラリ | 役割 |
|---|---|
| Vite + TypeScript | 土台（高速な開発サーバーとビルド、型安全性） |
| React Router | URL と画面の対応付け |
| TanStack Query | サーバー状態（APIデータの取得・キャッシュ・再取得） |
| Zustand | クライアント状態（検索条件、サイドバー開閉など画面側の状態） |
| React Hook Form + Zod | フォームとバリデーション（スキーマから型も導出） |
| MUI | テーブル・ダイアログ・入力部品などの UI コンポーネント |

ポイントは **TanStack Query と Zustand の役割分担** です。
「サーバーにあるデータ」は Query、「画面だけが持つ状態」は Zustand と分けると、
キャッシュや再取得の面倒が Query 側に閉じ、状態管理が単純になります。

## 実案件への差し替えポイント

- 本物の PostgreSQL を使う場合は `server/db.ts` の接続層を `pg` の Pool に差し替える（環境変数 `DATABASE_URL` で接続先を渡す形が定石）。seed の投入方式も「起動時に毎回」からマイグレーション＋初回のみ投入に替える
- 認証が必要なら `app/provider.tsx` に認証 Provider を追加し、`app/router.tsx` で保護ルートを分ける。API 側にも認証ミドルウェアを足す
- 境界ルールを機械的に守るなら ESLint の import 制限や dependency-cruiser を追加する
