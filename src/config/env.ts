// 環境変数はここで読み取り、アプリ内ではこのモジュール経由で参照する
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  appName: '業務アプリ（構成サンプル）',
}
