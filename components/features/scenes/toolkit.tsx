'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { SpriteG, type SpriteName } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    give: ['Hand out skill', 'Hand out prompt', 'Hand out rules', 'Hand out MCP server'],
    names: ['SKILL', 'PROMPT', 'RULES', 'MCP'],
    spoken: ['The skill', 'The prompt', 'The rules', 'The MCP server list'],
    same: [
      'Same skill, every agent.',
      'Same prompt, every agent.',
      'Same rules, every agent.',
      'Same MCP servers, every agent.',
    ],
    publish: (v: number) => `Publish v${v}`,
    board: (v: number) => `TOOLKIT v${v} · PRODUCTION`,
    served: 'SERVED OVER MCP',
    handed: (what: string, v: number) => `${what}, v${v}, served over MCP to all three agents.`,
    published: (v: number) => `v${v} is production. All agents updated.`,
    publishedStatus: (v: number) =>
      `Published v${v} with the production label. All three agents now use v${v}.`,
  },
  zh: {
    give: ['分发技能', '分发提示词', '分发规则', '分发 MCP 服务器'],
    names: ['技能', '提示词', '规则', 'MCP'],
    spoken: ['技能', '提示词', '规则', 'MCP 服务器列表'],
    same: [
      '同一个技能，每个智能体都有。',
      '同一个提示词，人人一致。',
      '同一套规则，人人遵守。',
      '同一组 MCP 服务器，人人可用。',
    ],
    publish: (v: number) => `发布 v${v}`,
    board: (v: number) => `工具箱 v${v} · PRODUCTION`,
    served: '经 MCP 提供',
    handed: (what: string, v: number) => `${what} v${v} 已经 MCP 发给全部三个智能体。`,
    published: (v: number) => `v${v} 已上线，所有智能体同步。`,
    publishedStatus: (v: number) => `已发布 v${v} 并标为 production，三个智能体都已用上 v${v}。`,
  },
})

/*
 * Toolkit: a workbench. The pegboard holds the project's skills, prompts,
 * rules and MCP servers; hand one out and a copy goes to every agent over
 * MCP. Publish a new version and every agent's tag moves to it at once.
 */

const BOARD = { x0: 660, x1: 900, y0: 104, y1: 232 }
const TOOL_X = [696, 752, 808, 864]
const TOOL_Y = 150
const TOOL_INK = ['#c6f24e', '#ffd166', '#7c8cff', '#fa7904']
const AGENTS: { x: number; sprite: SpriteName; h: number; flip?: boolean }[] = [
  { x: 530, sprite: 'bot', h: 52 },
  { x: 1010, sprite: 'laptop', h: 68, flip: true },
  { x: 1100, sprite: 'bot', h: 52 },
]
const tagY = (a: (typeof AGENTS)[number]) => GROUND - a.h - 56

type Flight = { id: number; tool: number; agent: number; delay: number }

function Tool({ i }: { i: number }) {
  const c = TOOL_INK[i]
  const shapes: ReactNode[][] = [
    [
      <rect key="a" x={-10} y={-15} width={20} height={9} fill={c} />,
      <rect key="b" x={-3} y={-15} width={6} height={5} fill="#4a3424" />,
      <rect key="c" x={-3} y={-6} width={6} height={20} fill={c} />,
      <rect key="d" x={-5} y={10} width={10} height={5} fill={c} />,
    ],
    [
      <rect key="a" x={-10} y={-10} width={20} height={20} fill="#f6f2ea" />,
      <rect key="b" x={-12} y={-14} width={24} height={5} fill={c} />,
      <rect key="c" x={-12} y={9} width={24} height={5} fill={c} />,
      <rect key="d" x={-6} y={-5} width={12} height={2} fill="#b0aaa0" />,
      <rect key="e" x={-6} y={0} width={9} height={2} fill="#b0aaa0" />,
      <rect key="f" x={-6} y={5} width={12} height={2} fill="#b0aaa0" />,
    ],
    [
      <rect key="a" x={-11} y={-13} width={22} height={26} fill={c} />,
      <rect key="b" x={-11} y={-13} width={5} height={26} fill="#4a55b0" />,
      <rect key="c" x={8} y={-11} width={3} height={22} fill="#f6f2ea" />,
      <rect key="d" x={-3} y={-5} width={9} height={3} fill="#f6f2ea" />,
      <rect key="e" x={-3} y={1} width={6} height={3} fill="#f6f2ea" />,
    ],
    [
      <rect key="a" x={-5} y={-15} width={3} height={9} fill="#ffd166" />,
      <rect key="b" x={2} y={-15} width={3} height={9} fill="#ffd166" />,
      <rect key="c" x={-9} y={-7} width={18} height={14} fill={c} />,
      <rect key="d" x={-2} y={7} width={4} height={8} fill="var(--sc-edge)" />,
    ],
  ]
  return <g>{shapes[i]}</g>
}

function Tag({
  x,
  y,
  v,
  held,
  flash,
}: {
  x: number
  y: number
  v: number
  held: boolean[]
  flash: number
}) {
  const { k } = useStage()
  const by = y + 44
  return (
    <g transform={`translate(${x} ${by}) scale(${k}) translate(${-x} ${-by})`}>
      <g key={flash} className={flash ? 'rv-pop' : undefined}>
        <Panel x={x - 40} y={y} w={80} h={44} edge={flash ? '#c6f24e' : 'var(--sc-edge)'}>
          <T x={x} y={y + 20} size={13} fill="#c6f24e" anchor="middle">
            v{v}
          </T>
          {held.map((h, i) => (
            <rect
              key={i}
              x={x - 27 + i * 14}
              y={y + 27}
              width={10}
              height={8}
              fill={h ? TOOL_INK[i] : 'var(--sc-body)'}
            />
          ))}
        </Panel>
      </g>
    </g>
  )
}

export default function ToolkitScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const [board, setBoard] = useState(1)
  const [live, setLive] = useState(1)
  const [flash, setFlash] = useState(0)
  const [held, setHeld] = useState(() => AGENTS.map(() => [true, false, false, false]))
  const [flights, setFlights] = useState<Flight[]>([])
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const next = useRef(1)
  // Ticks to sit out after a touch: about five seconds.
  const quiet = useRef(0)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const speak = useCallback((text: string, spoken = text) => {
    setSay({ text, n: next.current++ })
    setStatus(spoken)
  }, [])

  const give = useCallback(
    (tool: number) => {
      const batch = AGENTS.map((_, agent) => ({
        id: next.current++,
        tool,
        agent,
        delay: agent * 160,
      }))
      setFlights((f) => [...f, ...batch])
      speak(m.same[tool], m.handed(m.spoken[tool], board))
    },
    [board, m, speak]
  )

  const land = useCallback((f: Flight) => {
    setFlights((all) => all.filter((x) => x.id !== f.id))
    setHeld((h) => h.map((row, a) => (a === f.agent ? row.map((x, t) => x || t === f.tool) : row)))
  }, [])

  const publish = useCallback(() => {
    const v = board + 1
    setBoard(v)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setLive(v)
      setFlash((n) => n + 1)
    }, 500)
    speak(m.published(v), m.publishedStatus(v))
  }, [board, m, speak])

  // Keeps itself busy: hand out each tool, then publish.
  const auto = useRef((tick: number) => void tick)
  useEffect(() => {
    auto.current = (tick: number) => {
      const step = tick % 6
      if (step >= 1 && step <= 4) give(step - 1)
      else if (step === 5) publish()
    }
  })
  const tick = useTick(2600)
  useEffect(() => {
    if (tick === 0) return
    if (quiet.current > 0) quiet.current--
    else auto.current(tick)
  }, [tick])

  const user = (fn: () => void) => {
    quiet.current = 2
    fn()
  }
  const flying = flights.length > 0

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          {m.give.map((g, i) => (
            <Btn
              key={g}
              onClick={() => user(() => give(i))}
              tone={i === 2 ? 'blue' : i === 0 ? 'lime' : 'orange'}
            >
              {g}
            </Btn>
          ))}
          <Btn onClick={() => user(publish)} tone="lime">
            {m.publish(board + 1)}
          </Btn>
        </>
      }
    >
      {/* Off to the sides: a lantern and a pup keeping watch. */}
      <SpriteG name="lantern" x={300} y={GROUND} px={4} />
      <SpriteG name="pup" x={1290} y={GROUND} px={4} flip />

      {/* The workbench and its pegboard. */}
      <rect x={BOARD.x0 + 16} y={BOARD.y1} width={8} height={GROUND - BOARD.y1} fill="#4a3424" />
      <rect x={BOARD.x1 - 24} y={BOARD.y1} width={8} height={GROUND - BOARD.y1} fill="#4a3424" />
      <rect
        x={BOARD.x0}
        y={BOARD.y0}
        width={BOARD.x1 - BOARD.x0}
        height={BOARD.y1 - BOARD.y0}
        fill="#2a1d14"
      />
      <rect
        x={BOARD.x0 + 4}
        y={BOARD.y0 + 4}
        width={BOARD.x1 - BOARD.x0 - 8}
        height={BOARD.y1 - BOARD.y0 - 8}
        fill="#6b4a1e"
      />
      {Array.from({ length: 5 }, (_, r) =>
        Array.from({ length: 11 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={BOARD.x0 + 16 + c * 21}
            y={BOARD.y0 + 14 + r * 22}
            width={3}
            height={3}
            fill="#4a3424"
          />
        ))
      )}
      <g key={board} className="rv-pop">
        <Panel x={BOARD.x0 - 10} y={BOARD.y0 - 40} w={BOARD.x1 - BOARD.x0 + 20} h={32} logo>
          <T
            x={(BOARD.x0 + BOARD.x1) / 2}
            y={BOARD.y0 - 19}
            size={12}
            fill="#ffd166"
            anchor="middle"
          >
            {m.board(board)}
          </T>
        </Panel>
      </g>
      {TOOL_X.map((x, i) => (
        <g
          key={i}
          onClick={() => user(() => give(i))}
          style={{ cursor: 'pointer' }}
          pointerEvents="all"
        >
          <rect x={x - 2} y={TOOL_Y - 26} width={4} height={8} fill="#d9d4cb" />
          <g transform={`translate(${x} ${TOOL_Y})`}>
            <Tool i={i} />
          </g>
          <T x={x} y={TOOL_Y + 38} size={10} fill={TOOL_INK[i]} anchor="middle">
            {m.names[i]}
          </T>
        </g>
      ))}
      <g className={flying ? 'sc-blink' : undefined}>
        <T
          x={(BOARD.x0 + BOARD.x1) / 2}
          y={BOARD.y1 - 12}
          size={10}
          fill={flying ? '#c6f24e' : '#b0aaa0'}
          anchor="middle"
        >
          {m.served}
        </T>
      </g>

      {/* The agents, each with the version it runs and the tools it holds. */}
      {AGENTS.map((a, i) => (
        <g key={i}>
          <SpriteG name={a.sprite} x={a.x} y={GROUND} px={4} flip={a.flip} />
          <Tag x={a.x} y={tagY(a)} v={live} held={held[i]} flash={flash} />
        </g>
      ))}

      {flights.map((f) => {
        const a = AGENTS[f.agent]
        const sx = TOOL_X[f.tool]
        return (
          <Mover
            key={f.id}
            path={[
              [sx, TOOL_Y],
              [(sx + a.x) / 2, 70],
              [a.x, tagY(a) + 22],
            ]}
            ms={900}
            delay={f.delay}
            onDone={() => land(f)}
          >
            <Tool i={f.tool} />
          </Mover>
        )
      })}

      {say && <Bubble key={say.n} x={780} y={BOARD.y0 - 48} text={say.text} tone="lime" />}
    </Stage>
  )
}
