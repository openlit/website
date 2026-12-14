'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, GROUND, Panel, Stage, T, rand, textWidth, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    raise: 'Raise line',
    lower: 'Lower line',
    spike: 'Cause a spike',
    spikeSoon: 'A spend spike is on its way.',
    lineAt: (v: string) => `Alert line moved to ${v} an hour.`,
    fired: (x: string) => `Alert sent to #ai-cost: checkout spend ${x}x normal.`,
    card: (x: string) => `checkout spend ${x}x normal`,
    grouped: (v: string) => `${v} checks over the line, 1 message`,
    resolved: 'Resolved: spend is back under the line.',
    firing: 'FIRING',
    ok: 'RESOLVED',
    now: 'now',
    app: 'APP',
    spend: 'SPEND',
    line: 'LINE',
    alertAt: (v: string) => `ALERT ${v}`,
    otterFire: 'Spend jumped. One message sent.',
    otterCalm: 'Back under the line.',
  },
  zh: {
    raise: '抬高警戒线',
    lower: '降低警戒线',
    spike: '制造一次飙升',
    spikeSoon: '花费马上要飙升。',
    lineAt: (v: string) => `警戒线调到每小时 ${v}。`,
    fired: (x: string) => `已发到 #ai-cost：结账花费是平时的 ${x} 倍。`,
    card: (x: string) => `结账花费是平时的 ${x} 倍`,
    grouped: (v: string) => `超线 ${v} 次，只发 1 条`,
    resolved: '已恢复：花费回到线下。',
    firing: '告警中',
    ok: '已恢复',
    now: '刚刚',
    app: '应用',
    spend: '花费',
    line: '警戒线',
    alertAt: (v: string) => `告警 ${v}`,
    otterFire: '花费飙升，已发 1 条消息。',
    otterCalm: '回到线下了。',
  },
})
type Copy = (typeof COPY)['en']

/*
 * Alerts: a lighthouse over a night sea. Checkout's hourly spend scrolls past
 * as a stepped line; the dashed line is the alert rule. When spend crosses it
 * the lighthouse lights and one message lands in #ai-cost. More checks over
 * the line are grouped into that message, not sent again; it resolves once
 * spend drops back under.
 */

const N = 26
const STEP = 20
const X0 = 470
const BASE_Y = 262
const NORMAL = 50
const SPIKE = [150, 158, 155, 152, 146]
const LINE_MIN = 55
const LINE_MAX = 145
const LH = { x: 1062, lamp: 118 }

const yOf = (v: number) => BASE_Y - v
const times = (v: number) => Math.round((v / NORMAL) * 10) / 10

type Alert = { n: number; mult: number; checks: number; resolved: boolean }

function Readout({ spend, line, m, n }: { spend: number; line: number; m: Copy; n: Numbers }) {
  const { k } = useStage()
  const rate = (v: number) => n.per(n.usd(v), 'hr')
  return (
    <g transform={`translate(470 378) scale(${k}) translate(-470 -378)`}>
      <Panel x={470} y={318} w={180} h={60}>
        <T x={484} y={342} size={12} fill="#b0aaa0">
          {m.spend}
        </T>
        <T x={636} y={342} size={14} fill={spend > line ? '#ff5a4c' : '#f6f2ea'} anchor="end">
          {rate(spend)}
        </T>
        <T x={484} y={364} size={12} fill="#b0aaa0">
          {m.line}
        </T>
        <T x={636} y={364} size={14} fill="#ffd166" anchor="end">
          {rate(line)}
        </T>
      </Panel>
    </g>
  )
}

/** One message in #ai-cost, in the shape of a chat post. */
function Card({ a, m, n }: { a: Alert; m: Copy; n: Numbers }) {
  const { k } = useStage()
  const edge = a.resolved ? '#3fbf8f' : '#ff5a4c'
  const tx = 528
  return (
    <g transform={`translate(470 14) scale(${k}) translate(-470 -14)`}>
      <g className="rv-pop">
        <Panel x={470} y={14} w={384} h={80}>
          <rect x={476} y={20} width={4} height={68} fill={edge} />
          <rect x={488} y={24} width={28} height={28} fill="#fa7904" />
          <rect x={496} y={32} width={12} height={12} fill="var(--sc-deep)" />
          <T x={tx} y={38} size={13} weight={700}>
            OpenLIT
          </T>
          <rect
            x={tx + 66}
            y={27}
            width={textWidth(m.app, 9) + 10}
            height={14}
            fill="var(--sc-edge)"
          />
          <T x={tx + 71} y={38} size={9} fill="#b0aaa0">
            {m.app}
          </T>
          <T x={tx + 82 + textWidth(m.app, 9)} y={38} size={11} fill="#85807a">
            {m.now}
          </T>
          <g className={a.resolved ? undefined : 'sc-blink'}>
            <T x={840} y={38} size={11} fill={edge} anchor="end">
              {a.resolved ? m.ok : m.firing}
            </T>
          </g>
          <T x={tx} y={60} size={12} fill="#7c8cff">
            #ai-cost
          </T>
          <T x={tx + textWidth('#ai-cost ', 12)} y={60} size={12}>
            {`· ${m.card(n.dec(a.mult))}`}
          </T>
          <T x={tx} y={80} size={11} fill="#b0aaa0">
            {m.grouped(n.int(a.checks))}
          </T>
        </Panel>
      </g>
    </g>
  )
}

function Lighthouse({ lit }: { lit: boolean }) {
  const x = LH.x
  return (
    <g>
      <rect x={x - 82} y={GROUND - 24} width={164} height={28} fill="var(--sc-face)" />
      <rect x={x - 66} y={GROUND - 34} width={132} height={12} fill="var(--sc-edge)" />
      <rect x={x - 22} y={140} width={44} height={GROUND - 34 - 140} fill="#f6f2ea" />
      <rect x={x - 22} y={172} width={44} height={14} fill="#ff5a4c" />
      <rect x={x - 22} y={214} width={44} height={14} fill="#ff5a4c" />
      <rect x={x - 7} y={GROUND - 56} width={14} height={22} fill="var(--sc-body)" />
      <rect x={x - 30} y={132} width={60} height={8} fill="var(--sc-body)" />
      <rect x={x - 16} y={104} width={32} height={28} fill="var(--sc-body)" />
      <rect x={x - 12} y={108} width={24} height={20} fill={lit ? '#ffd166' : 'var(--sc-edge)'} />
      <rect x={x - 22} y={92} width={44} height={12} fill="#ff5a4c" />
      <rect x={x - 6} y={84} width={12} height={8} fill="#ff5a4c" />
    </g>
  )
}

function Beam() {
  const y = LH.lamp
  return (
    <g opacity={0.45} pointerEvents="none">
      <g className="sc-beam">
        <rect x={950} y={y - 6} width={98} height={12} fill="#ffd166" />
        <rect x={850} y={y - 12} width={100} height={24} fill="#ffd166" />
        <rect x={740} y={y - 18} width={110} height={36} fill="#ffd166" />
        <rect x={1076} y={y - 6} width={98} height={12} fill="#ffd166" />
        <rect x={1174} y={y - 12} width={120} height={24} fill="#ffd166" />
      </g>
    </g>
  )
}

export default function AlertsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [pts, setPts] = useState(() =>
    Array.from({ length: N }, (_, i) => NORMAL - 10 + Math.round(rand(i + 1) * 20))
  )
  const [line, setLine] = useState(100)
  const [alert, setAlert] = useState<Alert | null>(null)
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const next = useRef(1)
  const seq = useRef(N + 1)
  const spike = useRef(0)
  const firing = useRef(false)
  const touched = useRef(0)
  const clear = useRef(0)

  useEffect(() => () => window.clearTimeout(clear.current), [])

  const check = useCallback(
    (v: number, th: number) => {
      const over = v > th
      if (over && !firing.current) {
        firing.current = true
        window.clearTimeout(clear.current)
        const mult = times(v)
        setAlert({ n: next.current++, mult, checks: 1, resolved: false })
        setSay({ text: m.otterFire, n: next.current++ })
        setStatus(m.fired(n.dec(mult)))
      } else if (over) {
        setAlert((a) => (a ? { ...a, checks: a.checks + 1 } : a))
      } else if (firing.current) {
        firing.current = false
        setAlert((a) => (a ? { ...a, resolved: true } : a))
        setSay({ text: m.otterCalm, n: next.current++ })
        setStatus(m.resolved)
        clear.current = window.setTimeout(() => setAlert((a) => (a?.resolved ? null : a)), 4500)
      }
    },
    [m, n]
  )

  // The chart moves on a step each tick; now and then a spike rolls in.
  const tick = useTick(700)
  useEffect(() => {
    if (tick === 0) return
    if (tick % 20 === 10 && Date.now() - touched.current > 5000) spike.current = SPIKE.length
    let v: number
    if (spike.current > 0) {
      v = SPIKE[SPIKE.length - spike.current]
      spike.current--
    } else v = NORMAL - 10 + Math.round(rand(seq.current++) * 20)
    setPts((p) => [...p.slice(1), v])
    check(v, line)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const move = (d: number) => {
    touched.current = Date.now()
    const th = Math.max(LINE_MIN, Math.min(LINE_MAX, line + d))
    setLine(th)
    setStatus(m.lineAt(n.usd(th)))
    check(pts[N - 1], th)
  }
  const userSpike = () => {
    touched.current = Date.now()
    spike.current = SPIKE.length
    setStatus(m.spikeSoon)
  }

  const lit = alert !== null && !alert.resolved
  const last = pts[N - 1]

  return (
    <Stage
      label={label}
      status={status}
      floor="water"
      controls={
        <>
          <Btn onClick={() => move(15)} disabled={line >= LINE_MAX}>
            {m.raise}
          </Btn>
          <Btn onClick={() => move(-15)} disabled={line <= LINE_MIN}>
            {m.lower}
          </Btn>
          <Btn onClick={userSpike} tone="orange">
            {m.spike}
          </Btn>
        </>
      }
    >
      {/* The chart's band over the sea. */}
      <rect
        x={X0 - 8}
        y={100}
        width={N * STEP + 16}
        height={BASE_Y - 92}
        fill="var(--sc-deep)"
        opacity={0.55}
      />
      <rect x={X0 - 8} y={BASE_Y + 4} width={N * STEP + 16} height={3} fill="var(--sc-edge)" />
      {pts.map((v, i) => {
        const x = X0 + i * STEP
        const fill = v > line ? '#ff5a4c' : '#fa7904'
        const prev = i > 0 ? pts[i - 1] : v
        const y0 = Math.min(yOf(v), yOf(prev))
        return (
          <g key={i}>
            {i > 0 && prev !== v && (
              <rect
                x={x - 2}
                y={y0 - 2}
                width={4}
                height={Math.abs(yOf(v) - yOf(prev)) + 4}
                fill={fill}
              />
            )}
            <rect x={x} y={yOf(v) - 2} width={STEP} height={4} fill={fill} />
          </g>
        )
      })}

      {/* The alert rule: a dashed line that slides when moved. */}
      <g className="sc-ease" style={{ transform: `translateY(${yOf(line)}px)` }}>
        {Array.from({ length: Math.ceil((N * STEP) / 16) }, (_, i) => (
          <rect key={i} x={X0 + i * 16} y={-1} width={10} height={3} fill="#ffd166" />
        ))}
        <T x={X0 + 4} y={-8} size={11} fill="#ffd166">
          {m.alertAt(n.per(n.usd(line), 'hr'))}
        </T>
      </g>

      {lit && <Beam />}
      <Lighthouse lit={lit} />
      <g key={alert?.n ?? 0} className={lit ? 'rv-hop' : undefined}>
        <SpriteG name="lantern" x={LH.x - 50} y={GROUND - 34} px={3} />
      </g>

      <Readout spend={last} line={line} m={m} n={n} />
      {alert && <Card key={alert.n} a={alert} m={m} n={n} />}
      {say && (
        <Bubble
          key={say.n}
          x={LH.x - 50}
          y={GROUND - 92}
          text={say.text}
          tone={lit ? 'orange' : 'lime'}
        />
      )}
    </Stage>
  )
}
