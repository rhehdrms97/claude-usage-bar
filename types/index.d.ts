export type Limit = { kind: string; percentUsed: number }
export type Usage = {
  tokens?: number
  window: number
  percent?: number
  limits: Limit[]
}
declare module 'claude-code' {
  interface PluginState {
    'usage-bar': { usage: Usage | null }
  }
}
