'use client'

import { useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, GROUND, Panel, Stage, T, textWidth, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    title: 'OPENLIT ASSISTANT',
    hello: 'Ask me anything. I can do it too.',
    approve: 'Approve',
    approved: 'APPROVED',
    asked: (q: string) => `You asked: ${q}`,
    waiting: 'Nothing changes until you approve.',
    perAnswer: (c: string) => `${c} / ANSWER`,
    days: ['Mon', 'Tue', 'Wed', 'Thu'],
    qs: (n: Numbers) => [
      {
        ask: 'Set a budget for support',
        answer: 'support-agent is half of this week’s spend.',
        propose: `Add a ${n.per(n.usd(50), 'day')} budget alert to support-agent?`,
        done: `Alert on. I ring at ${n.usd(50)}.`,
        made: `Approved. A ${n.usd(50)} a day budget alert now watches support-agent.`,
      },
      {
        ask: 'Why did spend jump?',
        answer: 'Tuesday: gpt-4o retries doubled its tokens.',
        propose: 'Add a retries-by-model panel to Spend?',
        done: 'Panel added to your board.',
        made: 'Approved. A retries by model panel is on the Spend dashboard.',
      },
      {
        ask: 'Test a cheaper model',
        answer: 'Short gpt-4o replies could run on gpt-4o-mini.',
        propose: `Save ${n.int(200)} replies as a dataset and run an experiment?`,
        done: 'Dataset saved. Test it next.',
        made: `Approved. ${n.int(200)} short replies are saved as a dataset.`,
      },
    ],
  },
  zh: {
    title: 'OPENLIT 助手',
    hello: '有问题尽管问，活儿也能替你干。',
    approve: '批准',
    approved: '已批准',
    asked: (q: string) => `你问：${q}`,
    waiting: '你批准之前，什么都不会改。',
    perAnswer: (c: string) => `本次回答 ${c}`,
    days: ['周一', '周二', '周三', '周四'],
    qs: (n: Numbers) => [
      {
        ask: '给 support 设个预算',
        answer: 'support-agent 占本周花费的一半。',
        propose: `给 support-agent 加每天 ${n.usd(50)} 的预算提醒？`,
        done: `提醒已开，到 ${n.usd(50)} 就响。`,
        made: `已批准。support-agent 有了每天 ${n.usd(50)} 的预算提醒。`,
      },
      {
        ask: '花费为什么突然涨了？',
        answer: '周二 gpt-4o 重试，token 翻了一倍。',
        propose: '在花费看板加一个按模型看重试的面板？',
        done: '面板已加到看板上。',
        made: '已批准。花费看板多了按模型看重试的面板。',
      },
      {
        ask: '试试更便宜的模型',
        answer: 'gpt-4o 的短回复可以换成 gpt-4o-mini。',
        propose: `把 ${n.int(200)} 条回复存成数据集并跑个实验？`,
        done: '数据集已存好，下一步测试。',
        made: `已批准。${n.int(200)} 条短回复已存为数据集。`,
      },
    ],
  },
})

type Kind = 'alert' | 'panel' | 'dataset'
/** What each question's answer draws: bar labels (null: the day names), values, its own cost. */
const ANSWERS: { labels: string[] | null; values: number[]; cost: number; kind: Kind }[] = [
  {
    labels: ['support-agent', 'checkout', 'search', 'triage'],
    values: [412, 236, 128, 54],
    cost: 0.004,
    kind: 'alert',
  },
  { labels: null, values: [58, 141, 62, 60], cost: 0.006, kind: 'panel' },
  {
    labels: ['gpt-4o', 'claude-sonnet', 'gpt-4o-mini'],
    values: [318, 204, 41],
    cost: 0.005,
    kind: 'dataset',
  },
]

/*
 * AI Assistant: a night desk. The otter asks the big monitor a question; the
 * assistant reads the data, draws the chart it is talking about, answers in
 * one line and proposes a change. Nothing is made until Approve is pressed.
 */

const MON = { x: 570, y: 30, w: 460, h: 220 }
const CHART = { x0: 584, x1: 1016, base: 186, max: 70 }
const OTTER_X = 1100

/** The time, outside render (the compiler can't tell a handler from render). */
const now = () => Date.now()

type Phase = 'idle' | 'typing' | 'answer' | 'approved'

function Icon({ kind, x, y }: { kind: Kind; x: number; y: number }) {
  if (kind === 'alert')
    return (
      <g fill="#ffd166">
        <rect x={x + 6} y={y} width={4} height={2} />
        <rect x={x + 3} y={y + 2} width={10} height={8} />
        <rect x={x + 1} y={y + 10} width={14} height={3} />
        <rect x={x + 6} y={y + 14} width={4} height={3} />
      </g>
    )
  if (kind === 'panel')
    return (
      <g>
        <rect x={x} y={y} width={16} height={16} fill="var(--sc-edge)" />
        <rect x={x + 3} y={y + 8} width={3} height={6} fill="#c6f24e" />
        <rect x={x + 7} y={y + 4} width={3} height={10} fill="#c6f24e" />
        <rect x={x + 11} y={y + 10} width={3} height={4} fill="#c6f24e" />
      </g>
    )
  return (
    <g fill="#7c8cff">
      {[0, 6, 12].map((dy) => (
        <rect key={dy} x={x} y={y + dy} width={16} height={4} />
      ))}
    </g>
  )
}

/** Phones draw the monitor a little bigger, about its middle. */
function Zoom({ cx, cy, children }: { cx: number; cy: number; children: React.ReactNode }) {
  const { k } = useStage()
  const s = k > 1 ? 1.15 : 1
  return (
    <g
      transform={
        s === 1 ? undefined : `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`
      }
    >
      {children}
    </g>
  )
}

export default function AiAssistantScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const qs = m.qs(n)
  // Opens mid-answer, so the first frame already shows what it does.
  const [q, setQ] = useState(0)
  const [phase, setPhase] = useState<Phase>('answer')
  const [grown, setGrown] = useState(true)
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const timers = useRef<number[]>([])
  const touched = useRef(0)
  const shownAt = useRef(0)
  const next = useRef(1)

  useEffect(() => {
    const list = timers.current
    return () => list.forEach((id) => window.clearTimeout(id))
  }, [])
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const ask = (i: number) => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
    setQ(i)
    setPhase('typing')
    setGrown(false)
    setStatus(m.asked(qs[i].ask))
    later(() => {
      setPhase('answer')
      shownAt.current = now()
      setStatus(`${qs[i].answer} ${qs[i].propose} ${m.waiting}`)
      later(() => setGrown(true), 40)
    }, 1300)
  }

  const approve = () => {
    if (phase !== 'answer' || q < 0) return
    touched.current = now()
    setPhase('approved')
    shownAt.current = now()
    setSay({ text: qs[q].done, n: next.current++ })
    setStatus(qs[q].made)
  }

  // Asks on its own while left alone; it never approves for you.
  const tick = useTick(2500)
  useEffect(() => {
    if (tick === 0 || now() - touched.current < 6000 || phase === 'typing') return
    if (phase === 'idle' || now() - shownAt.current > 7000) ask((q + 1) % qs.length)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const user = (i: number) => {
    touched.current = now()
    ask(i)
  }

  const a = q >= 0 ? ANSWERS[q] : null
  const labels = a ? (a.labels ?? m.days) : []
  const top = a ? Math.max(...a.values) : 1
  const slot = a ? (CHART.x1 - CHART.x0) / a.values.length : 0
  const shown = phase === 'answer' || phase === 'approved'
  const cx = MON.x + MON.w / 2
  const cy = MON.y + MON.h / 2
  const qw = q >= 0 ? Math.round(textWidth(qs[q].ask, 13) + 22) : 0

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          {qs.map((item, i) => (
            <Btn key={item.ask} onClick={() => user(i)} pressed={q === i} tone="blue">
              {item.ask}
            </Btn>
          ))}
          <Btn onClick={approve} disabled={phase !== 'answer'} tone="lime">
            {m.approve}
          </Btn>
        </>
      }
    >
      {/* A lamp on the left, the desk, the monitor's stand. */}
      <rect x={380} y={150} width={6} height={GROUND - 150} fill="#2a2230" />
      <rect x={366} y={136} width={34} height={16} fill="var(--sc-edge)" />
      <rect x={370} y={152} width={26} height={6} fill="#ffd166" className="sc-beam" />
      <rect x={540} y={266} width={520} height={8} fill="#6b4a1e" />
      <rect x={540} y={266} width={520} height={3} fill="#8a6a3a" />
      <rect x={552} y={274} width={10} height={GROUND - 274} fill="#4a3424" />
      <rect x={1038} y={274} width={10} height={GROUND - 274} fill="#4a3424" />
      <rect x={1040} y={252} width={14} height={14} fill="#d9d4cb" />
      <rect x={1054} y={255} width={4} height={7} fill="#d9d4cb" />

      <Zoom cx={cx} cy={cy}>
        <rect x={cx - 14} y={MON.y + MON.h} width={28} height={16} fill="var(--sc-edge)" />
        <Panel x={MON.x} y={MON.y} w={MON.w} h={MON.h} edge="var(--sc-edge)" fill="var(--sc-deep)">
          <rect x={MON.x + 6} y={MON.y + 6} width={MON.w - 12} height={22} fill="var(--sc-body)" />
          <T x={MON.x + 18} y={MON.y + 22} size={12} fill="#fa7904">
            {m.title}
          </T>
          {a && shown && (
            <T x={MON.x + MON.w - 40} y={MON.y + 22} size={11} fill="#b0aaa0" anchor="end">
              {m.perAnswer(n.usd(a.cost, 3))}
            </T>
          )}
          {a && phase === 'approved' && (
            <g key={`icon${q}`} className="rv-pop">
              <Icon kind={a.kind} x={MON.x + MON.w - 30} y={MON.y + 9} />
            </g>
          )}

          {q < 0 && (
            <T x={MON.x + 18} y={MON.y + 52} size={13} fill="#c6f24e">
              {m.hello}
            </T>
          )}
          {q >= 0 && (
            <g key={`q${q}`} className="rv-pop">
              <rect x={1016 - qw} y={MON.y + 36} width={qw} height={22} fill="var(--sc-edge)" />
              <T x={1016 - qw + 11} y={MON.y + 52} size={13}>
                {qs[q].ask}
              </T>
            </g>
          )}
          {phase === 'typing' &&
            [0, 1, 2].map((i) => (
              <rect
                key={i}
                x={CHART.x0 + 4 + i * 14}
                y={MON.y + 70}
                width={8}
                height={8}
                fill="#b0aaa0"
                className="sc-blink"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}

          {a && shown && (
            <g key={`a${q}`}>
              {a.values.map((v, i) => {
                const h = Math.max(4, Math.round((CHART.max * v) / top))
                const bx = Math.round(CHART.x0 + slot * i + slot / 2)
                return (
                  <g key={labels[i]}>
                    <rect
                      x={bx - 22}
                      y={CHART.base - h}
                      width={44}
                      height={h}
                      fill={v === top ? '#fa7904' : '#7c8cff'}
                      className="sc-grow"
                      style={{
                        transform: `scaleY(${grown ? 1 : 0})`,
                        transitionDelay: `${i * 90}ms`,
                      }}
                    />
                    <g className="sc-fade" style={{ opacity: grown ? 1 : 0 }}>
                      <T x={bx} y={CHART.base - h - 6} size={11} anchor="middle">
                        {n.usd(v)}
                      </T>
                    </g>
                    <T x={bx} y={CHART.base + 14} size={10} fill="#b0aaa0" anchor="middle">
                      {labels[i]}
                    </T>
                  </g>
                )
              })}
              <rect
                x={CHART.x0}
                y={CHART.base}
                width={CHART.x1 - CHART.x0}
                height={2}
                fill="var(--sc-edge)"
              />
              <T x={MON.x + 18} y={MON.y + 190} size={13}>
                {qs[q].answer}
              </T>
              <T
                x={MON.x + 18}
                y={MON.y + 210}
                size={13}
                fill={phase === 'approved' ? '#c6f24e' : '#ffd166'}
              >
                {`${phase === 'approved' ? '+' : '?'} ${qs[q].propose}`}
              </T>
              {phase === 'answer' && (
                <rect
                  x={MON.x + 22 + textWidth(`? ${qs[q].propose}`, 13)}
                  y={MON.y + 200}
                  width={7}
                  height={12}
                  fill="#ffd166"
                  className="sc-blink"
                />
              )}
            </g>
          )}

          {phase === 'approved' && (
            <g key={`stamp${q}`} className="rv-pop">
              <rect x={cx - 84} y={MON.y + 82} width={168} height={44} fill="#c6f24e" />
              <rect
                x={cx - 80}
                y={MON.y + 86}
                width={160}
                height={36}
                fill="var(--sc-deep)"
                opacity={0.92}
              />
              <T x={cx} y={MON.y + 111} size={20} weight={700} fill="#c6f24e" anchor="middle">
                {m.approved}
              </T>
            </g>
          )}
        </Panel>
      </Zoom>

      <SpriteG name="laptop" x={OTTER_X} y={GROUND} px={4} flip />
      {say && <Bubble key={say.n} x={OTTER_X} y={GROUND - 74} text={say.text} tone="lime" />}
    </Stage>
  )
}
