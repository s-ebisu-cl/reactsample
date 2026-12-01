# CRUDの流れ（画面 → DB）

案件データの読み書きが、どのファイルのどのメソッドを通るかのまとめ。

## 全体の流れ

```
画面（app/routes/）
  → フック（features/cases/api/use-cases.ts） … TanStack Query
  → 入口（features/cases/api/cases-api.ts） … http / local を切り替えるだけ
  → 実装（cases-http-api.ts または cases-local-api.ts）
  → DB（サーバーの Postgres、またはブラウザ内蔵の Postgres）
```

- 画面は `features/cases/index.ts`（feature の公開API）経由でフックだけを呼ぶ
- 入口の `cases-api.ts` が環境変数 `VITE_DATA_MODE` で実装を差し替える。
  画面とフックはどちらのモードでも無変更

## 操作ごとの経路

### 一覧・ダッシュボード（Read）

1. `app/routes/cases/list.tsx`（ダッシュボードは `app/routes/dashboard.tsx`）が `useCases()` を呼ぶ
2. `use-cases.ts` の `useCases()` → `useQuery({ queryKey: caseKeys.all, queryFn: fetchCases })`
3. http版：`cases-http-api.ts` の `fetchCases()` → `lib/api-client.ts` の `apiRequest('/api/cases')`
   → `server/index.ts` の `app.get('/api/cases')` → `server/db.ts` の Postgres へ SELECT
4. local版：`cases-local-api.ts` の `fetchCases()` → `lib/local-db.ts` の `getLocalDb()`
   → ブラウザ内蔵 Postgres へ同じ SELECT
5. 結果は TanStack Query のキャッシュ経由で `components/case-table.tsx` が描画

### 詳細（Read）

- `app/routes/cases/detail.tsx` → `useCase(id)` → `fetchCase(id)`
- http は `GET /api/cases/:id`、local は `SELECT ... WHERE id = $1`

### 登録（Create）

- `app/routes/cases/new.tsx` → フォーム送信で `useCreateCase()` の `mutate()`
- `use-cases.ts` の `useCreateCase()` → `useMutation({ mutationFn: createCase })`。
  成功時に `caseKeys.all` を invalidate して一覧を再取得
- `createCase()` → http は `server/index.ts` の `app.post('/api/cases')` で INSERT、
  local は `cases-local-api.ts` の INSERT ... RETURNING

### 編集（Update）

- `app/routes/cases/edit.tsx` → `useCase(id)` で取得、`useUpdateCase(id)` の `mutate()` で保存
- `updateCase()` → http は `app.put('/api/cases/:id')`、local は UPDATE ... RETURNING

### 削除（Delete）

- `app/routes/cases/detail.tsx` → `useDeleteCase()` の `mutate()`
- `deleteCase()` → http は `app.delete('/api/cases/:id')`、local は DELETE 文

### 取引先一覧（Read のみ）

- `app/routes/clients/list.tsx` → `features/clients/api/use-clients.ts` の `useClients()`
  → `clients-api.ts` の `fetchClients()` → http は `GET /api/clients`、local は SELECT

## ポイント

- 向き先（サーバーの Postgres かブラウザ内 Postgres か）が変わっても、
  変わるのは `*-http-api.ts` / `*-local-api.ts` の層だけ
- SQL は両モードで同一。カラムの alias（`client_name AS "clientName"` など）で
  DB の snake_case を画面の camelCase に揃えている
