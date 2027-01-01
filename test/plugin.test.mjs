import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import {
  apply,
  loadAmbitionSkill,
  name as pluginName,
  parseSkillMarkdown,
} from '../lib/index.js'

test('SKILL.md v2.1 has valid frontmatter and embeds core v2.1 engineering mechanisms', async () => {
  const skill = await loadAmbitionSkill()
  assert.equal(skill.name, 'ambition')
  assert.match(skill.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  assert.ok(skill.description.length > 20, 'description should be non-trivial')
  assert.ok(skill.description.length <= 500, `description exceeds 500 chars: ${skill.description.length}`)

  // Core v2.0 + v2.1 pillars (Felix + Lauren Tan @poteto + Jiayi Weng Heuristic Learning)
  for (const marker of [
    '模式 A',
    '模式 B',
    'vacuously true',
    'Attack the Premise',
    'Why not double?',
    'PROGRESS.md',
    'BLOCKED.md',
    'Compile-to-Code',
    'Failure Trace',
    'Sim2Real',
  ]) {
    assert.ok(skill.content.includes(marker), `SKILL.md missing v2.1 pillar: ${marker}`)
  }
})

test('SVG icons follow Another Solution Lab Klein Blue 5-rule spec', async () => {
  for (const rel of ['../icon.svg', '../assets/logo.svg']) {
    const svg = await readFile(new URL(rel, import.meta.url), 'utf8')
    assert.ok(svg.includes('<svg'), `${rel} missing <svg>`)
    assert.ok(svg.includes('viewBox="0 0 100 100"'), `${rel} viewBox must be 0 0 100 100`)
    assert.ok(svg.includes('rx="22" fill="#002FA7"'), `${rel} missing solid Klein Blue base`)
    assert.ok(svg.includes('cx="77" cy="23" r="6.5" fill="#67E8F9"'), `${rel} missing locked birthmark star`)
    assert.ok(
      !/<(text|script|style|foreignObject|linearGradient|radialGradient|filter)\b/i.test(svg),
      `${rel} contains forbidden SVG tag`,
    )
  }
})

test('all plugin manifests stay valid, version-aligned at 2.1.0, and free of hype buzzwords', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  const agy = JSON.parse(await readFile(new URL('../plugin.json', import.meta.url), 'utf8'))
  const claude = JSON.parse(await readFile(new URL('../.claude-plugin/plugin.json', import.meta.url), 'utf8'))
  const en = JSON.parse(await readFile(new URL('../locale/en.json', import.meta.url), 'utf8'))
  const zh = JSON.parse(await readFile(new URL('../locale/zh.json', import.meta.url), 'utf8'))
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8')

  assert.equal(pluginName, 'ambition')
  assert.equal(pkg.version, '2.1.0')
  assert.equal(agy.version, '2.1.0')
  assert.equal(claude.version, '2.1.0')
  assert.equal(pkg.icon, './icon.svg')
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
  assert.equal(agy.name, 'ambition')
  assert.equal(agy.logo, 'assets/logo.svg')
  assert.equal(agy.suggestedPrompts.length, 3)
  assert.equal(en.meta.detail, 'docs/DETAIL.md')
  assert.equal(zh.meta.detail, 'docs/DETAIL.zh.md')

  // Enforce Another Solution Lab restrained copy guardrail
  assert.ok(!/(王炸|颠覆|史诗级|吊打|赋能|100% 零幻觉)/.test(readme), 'README contains banned hype buzzword')
})

test('Cordis apply() registers bundled ambition skill and /ambition command', async () => {
  const providers = []
  const commands = new Map()
  const submitted = []

  const fakeCtx = {
    logger: { warn() {} },
    skills: {
      registerProvider(factory) {
        providers.push(factory({}))
      },
    },
    commands: {
      register(def) {
        if (commands.has(def.name)) {
          throw new Error(`command "${def.name}" is already registered`)
        }
        commands.set(def.name, def)
      },
    },
    inject(deps, cb) {
      if (deps.every(d => Boolean(fakeCtx[d]))) {
        cb(fakeCtx)
      }
    },
  }

  apply(fakeCtx)

  // Verify bundled skill provider
  assert.equal(providers.length, 1)
  const listed = await providers[0].list({})
  assert.equal(listed.length, 1)
  assert.equal(listed[0].name, 'ambition')
  assert.equal(listed[0].source, 'bundled')
  assert.equal(listed[0].rank, 600)
  assert.equal(listed[0].invocation.userInvocable, true)

  const fullSkill = await providers[0].get(listed[0], {})
  assert.ok(fullSkill.content.includes('Ambition v2.1'))

  // Verify /ambition command with input + attachment
  assert.ok(commands.has('ambition'))
  const cmd = commands.get('ambition')
  assert.equal(cmd.input.attachments, true)

  const fakeAgent = {
    followup(msg) {
      submitted.push(msg)
    },
  }
  const fakeAttachment = { type: 'image', attachment: { id: 'img-1' } }
  const res = await cmd.handler({
    agent: fakeAgent,
    rawInput: '把网站加载时间从 10 秒压到 5 秒',
    attachments: [fakeAttachment],
  })

  assert.equal(res.kind, 'success')
  assert.equal(submitted.length, 1)
  assert.equal(submitted[0].role, 'user')
  assert.equal(submitted[0].source.kind, 'user')
  assert.ok(Object.isFrozen(submitted[0]))
  assert.equal(submitted[0].content.length, 2)
  assert.deepEqual(submitted[0].content[0], fakeAttachment)
  assert.ok(submitted[0].content[1].text.includes('<skill name="ambition">'))
  assert.ok(submitted[0].content[1].text.includes('把网站加载时间从 10 秒压到 5 秒'))

  // Verify empty input works gracefully
  const emptyRes = await cmd.handler({ agent: fakeAgent, rawInput: '   ', attachments: [] })
  assert.equal(emptyRes.kind, 'success')
  assert.equal(submitted.length, 2)
  assert.ok(submitted[1].content[0].text.includes('用户已直接输入 /ambition'))

  // Verify command collision falls back cleanly without throwing
  apply(fakeCtx)
  assert.ok(commands.has('ambition-prompt'))
})

test('parseSkillMarkdown handles missing frontmatter gracefully', () => {
  const parsed = parseSkillMarkdown('# Raw Content')
  assert.equal(parsed.name, 'ambition')
  assert.equal(parsed.content, '# Raw Content')
})
