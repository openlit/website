'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    add: 'Add from traffic',
    save: 'Save version',
    pin: 'Pin for experiment',
    draft: 'DRAFT',
    pinnedLabel: 'PINNED',
    prod: 'PROD',
    shelf: 'SAVED VERSIONS',
    packing: 'Real traffic. Packing it.',
    adding: (v: number) => `Four production traces on their way into the v${v} draft.`,
    added: (v: number, n: string) => `The v${v} draft now holds ${n} items.`,
    nothing: 'Nothing new to save yet.',
    saved: (v: number, n: string) => `Saved v${v} with ${n} items.`,
    savedStatus: (v: number, n: string, next: number) =>
      `Saved v${v} with ${n} items. Next change becomes v${next}.`,
    pinned: (v: number, n: string) => `v${v} · ${n} items · pinned`,
    pinnedStatus: (v: number, n: string) =>
      `v${v} with ${n} items is pinned. Experiments now run on exactly this version.`,
  },
  zh: {
    add: '从流量添加',
    save: '保存版本',
    pin: '固定给实验',
    draft: '草稿',
    pinnedLabel: '已固定',
    prod: '生产',
    shelf: '已保存版本',
    packing: '真实流量，装箱中。',
    adding: (v: number) => `四条生产链路正在装入 v${v} 草稿。`,
    added: (v: number, n: string) => `v${v} 草稿现有 ${n} 条数据。`,
    nothing: '还没有新内容可保存。',
    saved: (v: number, n: string) => `已保存 v${v}，共 ${n} 条。`,
    savedStatus: (v: number, n: string, next: number) =>
      `已保存 v${v}，共 ${n} 条。下次改动就是 v${next}。`,
    pinned: (v: number, n: string) => `v${v} · ${n} 条 · 已固定`,
    pinnedStatus: (v: number, n: string) => `v${v}（${n} 条）已固定，实验只用这个版本。`,
  },
})

/*
 * Datasets: a packing room. Production traces fly in through the door as
 * page cards; the otter packs them into the draft crate on the table. Save
 * and the crate goes onto the shelf as the next version; pin one and every
 * experiment runs on exactly that crate.
 */

const CRATE_X = 735
const TABLE_Y = 244
const OTTER_X = 588
const SHELF = { x0: 900, x1: 1140, rows: [180, 260] }
const PER_ADD = 4
const PER_CARD = 10

type Version = { v: number; items: number }
type Card = { id: number; delay: number }
type Say = { at: 'otter' | 'crate' | 'shelf'; text: string; n: number }

const slotOf = (i: number) => ({ x: 940 + (i % 3) * 80, y: SHELF.rows[i < 3 ? 0 : 1] })

function Readout({
  draft,
  items,
  pinned,
  m,
  n,
}: {
  draft: number
  items: number
  pinned: number | null
  m: typeof COPY.en
  n: Numbers
}) {
  const { k } = useStage()
  return (
    <g transform={`translate(470 26) scale(${k}) translate(-470 -26)`}>
      <Panel x={470} y={26} w={200} h={64}>
        <T x={486} y={50} fill="#b0aaa0">
          {m.draft}
        </T>
        <T x={654} y={50} size={14} fill="#ffd166" anchor="end">
          v{draft} · {n.int(items)}
        </T>
        <T x={486} y={72} fill="#b0aaa0">
          {m.pinnedLabel}
        </T>
        <T x={654} y={72} size={14} fill="#c6f24e" anchor="end">
          {pinned ? `v${pinned}` : '-'}
        </T>
      </Panel>
    </g>
  )
}

/** A wooden crate, its bottom middle at (0, 0). */
function Crate({
  w,
  h,
  label,
  sub,
  pages = 0,
}: {
  w: number
  h: number
  label: string
  sub?: string
  pages?: number
}) {
  const tops: ReactNode[] = []
  for (let i = 0; i < pages; i++)
    tops.push(
      <rect
        key={i}
        x={-w / 2 + 12 + i * ((w - 30) / 5)}
        y={-h - 8 + (i % 2) * 3}
        width={12}
        height={10}
        fill="#f6f2ea"
      />
    )
  return (
    <g>
      {tops}
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#2a1a0e" />
      <rect x={-w / 2 + 3} y={-h + 3} width={w - 6} height={h - 6} fill="#8a5a2a" />
      <rect x={-w / 2 + 3} y={-h + 3 + (h - 6) / 3} width={w - 6} height={3} fill="#6b4a1e" />
      <rect x={-w / 2 + 3} y={-h + 3 + ((h - 6) * 2) / 3} width={w - 6} height={3} fill="#6b4a1e" />
      <rect x={-w / 2 + 3} y={-h + 3} width={6} height={h - 6} fill="#5f3519" />
      <rect x={w / 2 - 9} y={-h + 3} width={6} height={h - 6} fill="#5f3519" />
      <rect
        x={-w / 2 + 14}
        y={-h / 2 - 10}
        width={w - 28}
        height={sub ? 22 : 18}
        fill="var(--sc-deep)"
      />
      <T
        x={sub ? -w / 2 + 18 : 0}
        y={-h / 2 + 4}
        size={sub ? 11 : 12}
        fill="#ffd166"
        anchor={sub ? 'start' : 'middle'}
      >
        {label}
      </T>
      {sub && (
        <T x={w / 2 - 18} y={-h / 2 + 4} size={11} fill="#f6f2ea" anchor="end">
          {sub}
        </T>
      )}
    </g>
  )
}

function Page() {
  return (
    <g>
      <rect x={-10} y={-13} width={20} height={26} fill="#120c08" />
      <rect x={-8} y={-11} width={16} height={22} fill="#f6f2ea" />
      <rect x={-5} y={-7} width={10} height={2} fill="#b0aaa0" />
      <rect x={-5} y={-2} width={8} height={2} fill="#b0aaa0" />
      <rect x={-5} y={3} width={10} height={2} fill="#b0aaa0" />
      <rect x={2} y={-11} width={6} height={4} fill="#fa7904" />
    </g>
  )
}

function Flag() {
  return (
    <g>
      <rect x={0} y={-30} width={3} height={30} fill="#d9d4cb" />
      <rect x={3} y={-30} width={16} height={10} fill="#c6f24e" />
      <rect x={3} y={-22} width={10} height={4} fill="#c6f24e" />
    </g>
  )
}

export default function DatasetsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const [versions, setVersions] = useState<Version[]>([
    { v: 1, items: 40 },
    { v: 2, items: 80 },
  ])
  const [draft, setDraft] = useState({ v: 3, items: 80, base: 80 })
  const [cards, setCards] = useState<Card[]>([])
  const [moving, setMoving] = useState<(Version & { id: number; slot: number }) | null>(null)
  const [pinned, setPinned] = useState<number | null>(2)
  const [hop, setHop] = useState(0)
  const [say, setSay] = useState<Say | null>(null)
  const [status, setStatus] = useState('')
  const next = useRef(1)
  // Ticks to sit out after a touch: about five seconds.
  const quiet = useRef(0)

  const speak = useCallback((at: Say['at'], text: string, spoken = text) => {
    setSay({ at, text, n: next.current++ })
    setStatus(spoken)
  }, [])

  const add = useCallback(() => {
    const batch = Array.from({ length: PER_ADD }, (_, i) => ({
      id: next.current++,
      delay: i * 220,
    }))
    setCards((c) => [...c, ...batch])
    speak('otter', m.packing, m.adding(draft.v))
  }, [draft.v, m, speak])

  const land = useCallback(
    (id: number) => {
      setCards((c) => c.filter((x) => x.id !== id))
      setHop((h) => h + 1)
      setDraft((d) => {
        const items = d.items + PER_CARD
        setStatus(m.added(d.v, n.int(items)))
        return { ...d, items }
      })
    },
    [m, n]
  )

  const save = useCallback(() => {
    if (moving) return
    if (draft.items === draft.base) {
      speak('crate', m.nothing)
      return
    }
    const slot = Math.min(versions.length, 5)
    setMoving({ id: next.current++, v: draft.v, items: draft.items, slot })
    setDraft({ v: draft.v + 1, items: draft.items, base: draft.items })
    speak(
      'crate',
      m.saved(draft.v, n.int(draft.items)),
      m.savedStatus(draft.v, n.int(draft.items), draft.v + 1)
    )
  }, [draft, moving, versions.length, m, n, speak])

  const shelve = useCallback(() => {
    if (!moving) return
    setVersions((vs) => [...vs, { v: moving.v, items: moving.items }])
    setMoving(null)
  }, [moving])

  const shown = versions.slice(-6)
  const pin = useCallback(() => {
    const last = versions[versions.length - 1]
    setPinned(last.v)
    speak('shelf', m.pinned(last.v, n.int(last.items)), m.pinnedStatus(last.v, n.int(last.items)))
  }, [versions, m, n, speak])

  // Keeps itself busy: pack twice, save, pin, rest.
  const auto = useRef((tick: number) => void tick)
  useEffect(() => {
    auto.current = (tick: number) => {
      const step = tick % 5
      if (step === 1 || step === 2) add()
      else if (step === 3) save()
      else if (step === 4) pin()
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

  const pinSlot = shown.findIndex((v) => v.v === pinned)
  const lastSlot = slotOf(shown.length - 1)
  const pages = Math.min(5, Math.round(draft.items / 30))

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          <Btn onClick={() => user(add)} tone="orange">
            {m.add}
          </Btn>
          <Btn onClick={() => user(save)} tone="lime" disabled={!!moving}>
            {m.save}
          </Btn>
          <Btn onClick={() => user(pin)} tone="blue">
            {m.pin}
          </Btn>
        </>
      }
    >
      {/* Off to the sides: a lantern, spare crates, a flag. */}
      <SpriteG name="lantern" x={330} y={GROUND} px={4} />
      <g transform={`translate(1290 ${GROUND})`}>
        <Crate w={64} h={34} label="" />
      </g>
      <g transform={`translate(1300 ${GROUND - 34})`}>
        <Crate w={50} h={28} label="" />
      </g>
      <SpriteG name="flag" x={1440} y={GROUND} px={4} flip />

      <Readout draft={draft.v} items={draft.items} pinned={pinned} m={m} n={n} />

      {/* The door production traffic comes through. */}
      <rect x={462} y={196} width={60} height={GROUND - 196} fill="#fa7904" />
      <rect x={468} y={202} width={48} height={GROUND - 202} fill="var(--sc-deep)" />
      <rect x={476} y={214} width={32} height={4} fill="var(--sc-edge)" />
      <T x={492} y={188} size={12} fill="#fa7904" anchor="middle">
        {m.prod}
      </T>

      {/* The work table and the draft crate. */}
      <rect x={640} y={TABLE_Y} width={196} height={8} fill="#6b4a1e" />
      <rect x={640} y={TABLE_Y} width={196} height={3} fill="#a8743a" />
      <rect x={650} y={TABLE_Y + 8} width={8} height={GROUND - TABLE_Y - 8} fill="#4a3424" />
      <rect x={818} y={TABLE_Y + 8} width={8} height={GROUND - TABLE_Y - 8} fill="#4a3424" />
      <g key={draft.v} className="rv-pop">
        <g transform={`translate(${CRATE_X} ${TABLE_Y})`}>
          <Crate w={112} h={56} label={`v${draft.v} · ${n.int(draft.items)}`} pages={pages} />
        </g>
      </g>

      <g key={hop} className={hop ? 'rv-hop' : undefined}>
        <SpriteG name="otter" x={OTTER_X} y={GROUND} px={4} />
      </g>

      {/* The shelf of saved versions. */}
      <T x={1020} y={104} size={11} fill="#b0aaa0" anchor="middle">
        {m.shelf}
      </T>
      <rect x={SHELF.x0} y={112} width={6} height={GROUND - 112} fill="#4a3424" />
      <rect x={SHELF.x1 - 6} y={112} width={6} height={GROUND - 112} fill="#4a3424" />
      {SHELF.rows.map((y) => (
        <rect key={y} x={SHELF.x0} y={y} width={SHELF.x1 - SHELF.x0} height={6} fill="#6b4a1e" />
      ))}
      {shown.map((v, i) => {
        const s = slotOf(i)
        return (
          <g key={v.v} className="sc-ease" style={{ transform: `translate(${s.x}px, ${s.y}px)` }}>
            <Crate w={68} h={36} label={`v${v.v}`} sub={n.int(v.items)} />
            {v.v === pinned && (
              <g key={`p${pinned}`} className="rv-pop">
                <g transform="translate(22 -36)">
                  <Flag />
                </g>
              </g>
            )}
          </g>
        )
      })}

      {cards.map((c) => (
        <Mover
          key={c.id}
          path={[
            [492, 240],
            [520, 170],
            [610, 128],
            [700, 150],
            [CRATE_X, TABLE_Y - 40],
          ]}
          ms={1100}
          delay={c.delay}
          onDone={() => land(c.id)}
        >
          <Page />
        </Mover>
      ))}

      {moving && (
        <Mover
          key={moving.id}
          path={[
            [CRATE_X, TABLE_Y],
            [CRATE_X + 40, 120],
            [slotOf(moving.slot).x, slotOf(moving.slot).y - 50],
            [slotOf(moving.slot).x, slotOf(moving.slot).y],
          ]}
          ms={1200}
          onDone={shelve}
        >
          <Crate w={68} h={36} label={`v${moving.v}`} sub={n.int(moving.items)} />
        </Mover>
      )}

      {say && (
        <Bubble
          key={say.n}
          x={
            say.at === 'otter'
              ? OTTER_X
              : say.at === 'crate'
                ? CRATE_X
                : pinSlot >= 0
                  ? slotOf(pinSlot).x
                  : lastSlot.x
          }
          y={
            say.at === 'otter'
              ? GROUND - 78
              : say.at === 'crate'
                ? TABLE_Y - 72
                : (pinSlot >= 0 ? slotOf(pinSlot).y : lastSlot.y) - 70
          }
          text={say.text}
          tone={say.at === 'shelf' ? 'lime' : say.at === 'crate' ? 'orange' : 'white'}
        />
      )}
    </Stage>
  )
}
