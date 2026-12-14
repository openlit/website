'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useStage, sceneActive } from './kit'
import type { SceneProps } from '.'

/** Calls the latest fn every ms while the scene is on screen in a visible tab. */
function useEvery(ms: number, fn: () => void) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    const id = window.setInterval(() => {
      if (sceneActive()) ref.current()
    }, ms)
    return () => window.clearInterval(id)
  }, [ms])
}
const now = () => Date.now()

const COPY = messages({
  en: {
    race: 'Race',
    racing: 'Racing...',
    dataset: (v: number) => `Dataset v${v}`,
    pinned: (v: number) => `DATASET V${v} · PINNED`,
    baseline: 'BASELINE',
    ci: 'CI',
    pass: 'PASS',
    fail: 'FAIL',
    wait: '...',
    finish: 'FINISH',
    off: 'And they are off.',
    pin: (v: number) => `Pinned dataset v${v}. Press Race to run it.`,
    wins: (name: string, q: string, c: string) => `${name} wins: ${q} for ${c}`,
    gate: (ok: boolean, b: string): string =>
      ok
        ? `CI passes: the winner clears the ${b} baseline.`
        : `CI fails: the winner is below the ${b} baseline.`,
    first: (name: string) => `${name} crossed first, but speed is not the score.`,
  },
  zh: {
    race: '开跑',
    racing: '比赛中……',
    dataset: (v: number) => `数据集 v${v}`,
    pinned: (v: number) => `数据集 V${v} · 已固定`,
    baseline: '基线',
    ci: 'CI',
    pass: '通过',
    fail: '失败',
    wait: '...',
    finish: '终点',
    off: '比赛开始。',
    pin: (v: number) => `已固定数据集 v${v}，按“开跑”运行。`,
    wins: (name: string, q: string, c: string) => `${name} 胜出：${q}，花 ${c}`,
    gate: (ok: boolean, b: string): string =>
      ok ? `CI 通过：胜者高于 ${b} 基线。` : `CI 失败：胜者低于 ${b} 基线。`,
    first: (name: string) => `${name} 最先冲线，但快不等于好。`,
  },
})
type Copy = (typeof COPY)['en']

/*
 * Experiments: four models race over a pinned dataset. Who crosses first is
 * luck; who wins is the best quality for the money. A CI badge checks the
 * winner against the 90% baseline. Pin the other dataset version and the
 * results change with it.
 */

const MODELS = [
  { name: 'claude-sonnet', short: 'Sonnet', color: '#fa7904' },
  { name: 'gpt-5-mini', short: 'GPT-5 mini', color: '#3fbf8f' },
  { name: 'gemini-flash', short: 'Flash', color: '#7c8cff' },
  { name: 'claude-haiku', short: 'Haiku', color: '#ffd166' },
]
// Quality (%) and cost ($) per model, on each dataset version.
const RESULTS: Record<1 | 2, { q: number; c: number }[]> = {
  1: [
    { q: 96, c: 2.1 },
    { q: 92, c: 0.55 },
    { q: 86, c: 0.38 },
    { q: 94, c: 0.4 },
  ],
  2: [
    { q: 93, c: 2.3 },
    { q: 89, c: 0.6 },
    { q: 88, c: 0.34 },
    { q: 87, c: 0.42 },
  ],
}
const BASELINE = 90
const LANES = [190, 226, 262, 298]
const START = 650
const LINE = 1040
const PARK = 1072

function winnerOf(v: 1 | 2) {
  const r = RESULTS[v]
  return r.reduce((b, x, i) => (x.q / x.c > r[b].q / r[b].c ? i : b), 0)
}

function Kart({ color }: { color: string }) {
  return (
    <g>
      <rect x={-22} y={-14} width={44} height={10} fill={color} />
      <rect x={-22} y={-14} width={44} height={3} fill="#f6f2ea" opacity={0.35} />
      <rect x={-6} y={-24} width={12} height={10} fill="#f6f2ea" />
      <rect x={-2} y={-22} width={8} height={4} fill="var(--sc-deep)" />
      <rect x={18} y={-12} width={6} height={4} fill="#ffd166" />
      <rect x={-18} y={-6} width={10} height={6} fill="var(--sc-deep)" />
      <rect x={8} y={-6} width={10} height={6} fill="var(--sc-deep)" />
    </g>
  )
}

function Trophy({ x, y }: { x: number; y: number }) {
  return (
    <g className="rv-pop">
      <rect x={x - 8} y={y - 22} width={16} height={10} fill="#ffd166" />
      <rect x={x - 12} y={y - 20} width={4} height={6} fill="#b7791f" />
      <rect x={x + 8} y={y - 20} width={4} height={6} fill="#b7791f" />
      <rect x={x - 3} y={y - 12} width={6} height={6} fill="#b7791f" />
      <rect x={x - 7} y={y - 6} width={14} height={4} fill="#ffd166" />
    </g>
  )
}

/** Words drawn bigger on phones, about where they're anchored. */
function Scaled({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  const { k } = useStage()
  return <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>
}

function Readout({ v, ci, m, n }: { v: 1 | 2; ci: boolean | null; m: Copy; n: Numbers }) {
  const { k } = useStage()
  const tone = ci === null ? '#85807a' : ci ? '#c6f24e' : '#ff5a4c'
  return (
    <g transform={`translate(470 16) scale(${k}) translate(-470 -16)`}>
      <Panel x={470} y={16} w={240} h={92}>
        <T x={486} y={40} size={12} fill="#7c8cff">
          {m.pinned(v)}
        </T>
        <T x={486} y={62} size={12} fill="#b0aaa0">
          {m.baseline}
        </T>
        <T x={694} y={62} size={14} fill="#f6f2ea" anchor="end">
          {n.pct(BASELINE / 100)}
        </T>
        <T x={486} y={90} size={14} fill="#b0aaa0">
          {m.ci}
        </T>
        <rect x={604} y={72} width={90} height={24} fill={tone} />
        <rect x={607} y={75} width={84} height={18} fill="var(--sc-deep)" />
        <T x={649} y={89} size={13} fill={tone} anchor="middle">
          {ci === null ? m.wait : ci ? m.pass : m.fail}
        </T>
      </Panel>
    </g>
  )
}

export default function ExperimentsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [v, setV] = useState<1 | 2>(1)
  const [run, setRun] = useState(0)
  const [ms, setMs] = useState([0, 0, 0, 0])
  const [done, setDone] = useState<number[]>([])
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)
  const idle = useRef(0)

  const racing = run > 0 && done.length < MODELS.length
  const over = run > 0 && done.length === MODELS.length
  const win = winnerOf(v)
  const ci = over ? RESULTS[v][win].q >= BASELINE : null

  const race = useCallback(() => {
    if (racing) return
    setMs(MODELS.map(() => 1800 + Math.round(Math.random() * 1800)))
    setDone([])
    setRun((r) => r + 1)
    setSay(null)
    setStatus(m.off)
  }, [racing, m])

  const finish = (i: number) => {
    if (done.includes(i)) return
    const nd = [...done, i]
    setDone(nd)
    if (nd.length === 1) setStatus(m.first(MODELS[i].name))
    if (nd.length === MODELS.length) {
      const r = RESULTS[v][win]
      const text = m.wins(MODELS[win].short, n.pct(r.q / 100), n.usd(r.c, 2))
      setSay({ text, n: run })
      setStatus(`${text}. ${m.gate(r.q >= BASELINE, n.pct(BASELINE / 100))}`)
    }
  }

  const pin = (nv: 1 | 2) => {
    touched.current = now()
    if (nv === v || racing) return
    setV(nv)
    setRun(0)
    setDone([])
    setSay(null)
    setStatus(m.pin(nv))
  }

  // Races on its own, then pins the other dataset and races again.
  useEvery(1600, () => {
    if (now() - touched.current < 5000 || racing) return
    if (run === 0) return race()
    idle.current += 1
    if (idle.current >= 4) {
      idle.current = 0
      setV((x) => (x === 1 ? 2 : 1))
      setRun(0)
      setDone([])
      setSay(null)
    }
  })

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          <Btn
            onClick={() => {
              touched.current = now()
              race()
            }}
            disabled={racing}
            tone="orange"
          >
            {racing ? m.racing : m.race}
          </Btn>
          {([1, 2] as const).map((d) => (
            <Btn key={d} onClick={() => pin(d)} pressed={v === d} disabled={racing} tone="blue">
              {m.dataset(d)}
            </Btn>
          ))}
        </>
      }
    >
      <Readout v={v} ci={ci} m={m} n={n} />

      {/* Side extras: the otter waving the flag, a pup in the stands. */}
      <SpriteG name="flag" x={1210} y={GROUND} px={4} flip />
      <SpriteG name="pup" x={360} y={GROUND} px={4} />

      {/* Lanes, start line and the finish gantry. */}
      {LANES.map((y) => (
        <g key={y}>
          <rect x={600} y={y} width={520} height={4} fill="var(--sc-edge)" />
          {Array.from({ length: 12 }, (_, j) => (
            <rect key={j} x={612 + j * 40} y={y - 18} width={16} height={2} fill="var(--sc-body)" />
          ))}
        </g>
      ))}
      <rect x={START - 34} y={164} width={4} height={GROUND - 164} fill="#f6f2ea" opacity={0.5} />
      {Array.from({ length: 17 }, (_, j) => (
        <rect key={j} x={LINE + (j % 2) * 6} y={164 + j * 8} width={6} height={8} fill="#f6f2ea" />
      ))}
      <rect x={LINE - 40} y={142} width={92} height={22} fill="var(--sc-edge)" />
      <rect x={LINE - 40} y={142} width={92} height={3} fill="#fa7904" />
      <T x={LINE + 6} y={158} size={11} fill="#f6f2ea" anchor="middle">
        {m.finish}
      </T>

      {MODELS.map((mo, i) => {
        const y = LANES[i]
        const r = RESULTS[v][i]
        const home = done.includes(i)
        return (
          <g key={mo.name}>
            <Scaled x={458} y={y - 8}>
              <T x={458} y={y - 8} size={11} fill={mo.color}>
                {mo.name}
              </T>
            </Scaled>
            {run > 0 ? (
              <Mover
                key={`${run}-${i}`}
                path={[
                  [START, y],
                  [PARK, y],
                ]}
                ms={ms[i]}
                onDone={() => finish(i)}
              >
                <Kart color={mo.color} />
              </Mover>
            ) : (
              <g transform={`translate(${START} ${y})`}>
                <Kart color={mo.color} />
              </g>
            )}
            {home && (
              <Scaled x={LINE - 12} y={y - 8}>
                <g className="rv-pop">
                  <T
                    x={LINE - 12}
                    y={y - 8}
                    size={11}
                    fill={over && i === win ? '#ffd166' : '#f6f2ea'}
                    anchor="end"
                  >
                    {`${n.pct(r.q / 100)} · ${n.usd(r.c, 2)}`}
                  </T>
                </g>
              </Scaled>
            )}
            {over && i === win && <Trophy x={PARK + 36} y={y} />}
          </g>
        )
      })}

      {say && (
        <Bubble key={say.n} x={LINE + 6} y={138} text={say.text} tone={ci ? 'lime' : 'orange'} />
      )}
    </Stage>
  )
}
