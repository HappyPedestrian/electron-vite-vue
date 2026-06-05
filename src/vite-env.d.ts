/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 开发环境-前端地址
  readonly VITE_DEV_SERVER_URL: string
  // 更多环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
