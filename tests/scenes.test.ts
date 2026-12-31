import { expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

const PANE = {
  plugin: 'buddy-pro',
  component: 'Pane',
  requestId: 'buddy-pro',
  surface: 'terminal',
  props: { title: 'Buddy Pro', isFocused: false, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} },
  viewport: { columns: 46, rows: 22 },
} as const

const BESIDE = {
  plugin: 'buddy-pro',
  component: 'BesidePrompt',
  requestId: 'beside',
  surface: 'terminal',
  props: { maxColumns: 30, floatColumns: 40, floatRows: 10, isWorking: false, view: {} },
} as const

const LOOK = '{"name":"Test","color":"#ff0000","sprite":["  /\\\\_/\\\\","  (o.o)","  > ^ <"],"mini":["/\\\\_/\\\\","(o.o)"]}'

function world(on: On) {
  const clock = mock.clock(on)
  const said: unknown[] = []
  mock.env(on, {})
  mock.store(on)
  on('settings.read', () => ({ value: { language: 'english' } }))
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('model.complete', () => ({ value: { isAnswered: true, text: LOOK } }) as never)
  on('tool.call', (_, e) => (e.tool === 'Bash' && e.command === 'boom' ? { result: {}, isError: true } : { result: {} }) as never)
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return h(Text, {}, 'engine')
  })

  return { clock, said }
}

const PLACES: [string, string][] = [
  ['a snow fox', 'snow'],
  ['un cangrejo ermitaño', 'beach'],
  ['an owl with glasses', 'night'],
  ['un dragón bebé', 'volcano'],
]

for (const [description, place] of PLACES) {
  test(`hatch in the ${place}`, async ($, on) => {
    const { clock } = world(on)
    await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
    const born = await $.command.run({ command: 'buddy-pro-new', args: description } as never)
    expect(born.text!.startsWith('Test hatched')).toBe(true)
    for (const ticks of [20, 90]) {
      await clock.advance(ticks * 90 - (ticks === 90 ? 20 * 90 : 0))
      const ui = await $.ui.mount(PANE)
      const rows = (await ui.findAll({ type: 'Text' })).map(one => one.text).filter(text => [...text].length === 44)
      expect(rows.length).toBeGreaterThan(10)
      await ui.unmount()
    }
  })
}

test('the buddy blinks, sways and reacts to tools', async ($, on) => {
  const { clock } = world(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await $.command.run({ command: 'buddy-pro-new', args: 'a cat' } as never)
  await clock.advance(60_000)

  const texts = async () => {
    const ui = await $.ui.mount(BESIDE)
    const found = (await ui.findAll({ type: 'Text' })).map(one => one.text)
    await ui.unmount()
    return found
  }
  const seen = new Set<string>()
  for (let i = 0; i < 160; i++) {
    await clock.advance(100)
    seen.add((await texts()).join('|'))
  }
  expect([...seen].some(frame => frame.includes('(o.o)'))).toBe(true)
  expect([...seen].some(frame => frame.includes('(-.-)'))).toBe(true)

  const ok = await $.tool.call({ tool: 'Read', file_path: '/x' } as never)
  expect(ok).toBeDefined()
  expect((await texts()).join('|')).toMatch(/Reading before touching|Looking for clues/)

  const bad = await $.tool.call({ tool: 'Bash', command: 'boom' } as never)
  expect((bad as { isError?: boolean }).isError).toBe(true)
  expect((await texts()).join('|')).toMatch(/that one failed|Try another way/)
})

test('no description offers species', async ($, on) => {
  world(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const reply = await $.command.run({ command: 'buddy-pro-new', args: '' } as never)
  expect(reply.text!.split('\n').length).toBe(7)
  const ui = await $.ui.mount(PANE)
  expect(await ui.find({ type: 'Text', text: /No idea yet/ })).toBeDefined()
  await ui.unmount()
})
