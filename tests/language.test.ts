import { expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

type Case = { name: string; setting?: string; env?: Record<string, string>; option?: string; spanish: boolean }

const CASES: Case[] = [
  { name: 'Claude Code set to spanish', setting: 'spanish', env: { LANG: 'en_US.UTF-8' }, spanish: true },
  { name: 'Claude Code set to english over a Spanish system', setting: 'english', env: { LANG: 'es_AR.UTF-8' }, spanish: false },
  { name: 'no setting, Spanish locale', env: { LANG: 'es_AR.UTF-8' }, spanish: true },
  { name: 'no setting, another locale', env: { LANG: 'fr_FR.UTF-8' }, spanish: false },
  { name: 'option es wins', setting: 'english', option: 'es', spanish: true },
  { name: 'option en wins', setting: 'spanish', option: 'en', spanish: false },
]

const PANE = {
  plugin: 'buddy-pro',
  component: 'Pane',
  requestId: 'buddy-pro',
  props: { title: 'Buddy Pro', isFocused: false, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
} as const

for (const c of CASES) {
  test(c.name, { options: c.option ? { language: c.option } : {} }, async ($, on: On) => {
    const described: string[] = []
    mock.env(on, c.env ?? {})
    mock.store(on)
    on('settings.read', () => ({ value: c.setting ? { language: c.setting } : {} }))
    on('command.register', (_, e) => {
      described.push(e.description)
      return { value: { command: e.name } }
    })
    on('ui.open', () => ({ value: { isPlaced: true } }))
    on('session.start', (_, e) => ({ cwd: e.cwd }))

    await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
    expect(described.length).toBe(7)
    expect(described[0]!.startsWith(c.spanish ? 'Menú de Buddy Pro' : 'Buddy Pro menu')).toBe(true)

    const help = await $.command.run({ command: 'buddy-pro-help', args: '' } as never)
    expect(help.text!.startsWith(c.spanish ? 'Comandos de Buddy Pro:' : 'Buddy Pro commands:')).toBe(true)

    const bad = await $.command.run({ command: 'buddy-pro-use', args: '9' } as never)
    expect(bad.text).toBe(c.spanish ? 'No hay un buddy con ese número.' : 'There is no buddy with that number.')

    const ui = await $.ui.mount({ ...PANE, surface: 'terminal' })
    expect(await ui.find({ type: 'Text', text: c.spanish ? /Todavía no tienes/ : /You don't have a buddy yet/ })).toBeDefined()
    await ui.unmount()
  })
}

// With nothing set anywhere, the system locale decides and nothing throws.
test('nothing set', async ($, on) => {
  mock.env(on, {})
  mock.store(on)
  on('settings.read', () => ({ value: {} }))
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const help = await $.command.run({ command: 'buddy-pro-help', args: '' } as never)
  expect(/^(Comandos de Buddy Pro:|Buddy Pro commands:)/.test(help.text!)).toBe(true)
})
