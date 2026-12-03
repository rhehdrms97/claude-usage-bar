import { atom, read, update } from 'claude-code'
import type { Register, SessionContextUsage, SessionRateLimit } from 'claude-code'
import type { Usage } from '../types'

const usage = atom({ plugin: 'usage-bar', key: 'usage' } as const, null)

const toUsage = (context: SessionContextUsage, rateLimits: SessionRateLimit[]): Usage => ({
  tokens: context.tokens,
  window: context.window,
  percent: context.percent,
  limits: rateLimits.map(l => ({ kind: l.kind, percentUsed: l.percentUsed })),
})

const levelColor = (p: number) => (p >= 85 ? 'error' : p >= 60 ? 'warning' : 'success')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    try {
      const u = await $.session.usage()
      await update($, usage, () => toUsage(u.context, u.rateLimits))
    } catch {}
    return r
  })

  on('session.measure', async ($, e, next) => {
    await update($, usage, () => toUsage(e.context, e.rateLimits))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    let u = await read($, usage)
    if (u === null) {
      try {
        const s = await $.session.usage()
        const fresh = toUsage(s.context, s.rateLimits)
        u = fresh
        await update($, usage, () => fresh)
      } catch {
        return next(e)
      }
    }
    const { Box, Text } = $.ui.resolve(e)

    const Gauge = (key: string, label: string, pct: number | undefined) => {
      const p = pct === undefined ? 0 : Math.max(0, Math.min(100, pct))
      const color = pct === undefined ? 'inactive' : levelColor(p)
      return (
        <Box key={key} flexDirection="row" alignItems="center" gap="sm" width={0} flexGrow={1} flexShrink={1} overflow="hidden">
          <Text size="caption" weight="medium" dimColor>{label}</Text>
          <Box flexGrow={1} minWidth={4} height={1} backgroundColor="promptBorder" overflow="hidden">
            <Box width={`${p}%`} height={1} backgroundColor={color} />
          </Box>
          <Text size="caption" weight="bold" color={color} tabular>
            {pct === undefined ? '—' : `${Math.round(p)}%`}
          </Text>
        </Box>
      )
    }

    const Divider = (key: string) => (
      <Box key={key} marginX="md" flexShrink={0}>
        <Text size="caption" color="subtle">│</Text>
      </Box>
    )

    const ctxPct = u.percent ?? (u.tokens !== undefined && u.window ? (u.tokens / u.window) * 100 : undefined)
    const five = u.limits.find(l => l.kind === 'five_hour')
    const week = u.limits.find(l => l.kind === 'seven_day')

    return (
      <Box flexDirection="row" alignItems="center" paddingX="sm" width="100%" overflow="hidden">
        {Gauge('ctx', '컨텍스트', ctxPct)}
        {Divider('d1')}
        {Gauge('five_hour', '5시간', five?.percentUsed)}
        {Divider('d2')}
        {Gauge('seven_day', '주간', week?.percentUsed)}
      </Box>
    )
  })
}
