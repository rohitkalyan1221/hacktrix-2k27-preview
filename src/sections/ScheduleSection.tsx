import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { DAY_1_SCHEDULE, DAY_2_SCHEDULE, type ScheduleSlot } from '../data/hacktrix'

type Tab = 'day1' | 'day2' | 'all'

const PHASE_DOT_COLORS: Record<ScheduleSlot['phase'], string> = {
  morning: '#ffca7a',
  day: '#fc7a04',
  evening: '#d9532f',
  night: '#770a13',
  dawn: '#ff9d42',
  finale: '#ffd28a',
}

function SlotRow({ slot }: { slot: ScheduleSlot }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-white/20 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3 sm:items-center">
        <span
          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full sm:mt-0"
          style={{
            backgroundColor: PHASE_DOT_COLORS[slot.phase],
            boxShadow: `0 0 10px ${PHASE_DOT_COLORS[slot.phase]}88`,
          }}
        />
        <div>
          <p className="text-sm font-semibold text-white">{slot.title}</p>
          {slot.note && <p className="text-xs text-white/55">{slot.note}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2 pl-5 sm:pl-0">
        <span className="font-mono-tech text-xs font-medium text-[#ff9d42]">
          {slot.time}
        </span>
      </div>
    </div>
  )
}

export function ScheduleSection() {
  const [tab, setTab] = useState<Tab>('all')

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#ff9d42] uppercase">
            05 · 04 · DEMO &amp; FINALE
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Schedule
          </h2>
          <p className="mt-1 text-xs text-white/55 sm:text-sm">Timings may change.</p>
        </div>

        {/* Tabs */}
        <div className="glass-pill inline-flex rounded-xl p-1">
          {[
            { id: 'day1' as Tab, label: 'Day 1 · 12 Feb' },
            { id: 'day2' as Tab, label: 'Day 2 · 13 Feb' },
            { id: 'all' as Tab, label: 'View All' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === t.id
                  ? 'bg-[#fc7a04] text-[#07070a]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Glowing night -> morning timeline energy ribbon */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#080912]/80 px-4 py-3">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] tracking-wider text-white/60 uppercase">
          <span className="inline-flex items-center gap-1.5">
            <Sun className="h-3.5 w-3.5 text-[#ffca7a]" aria-hidden="true" />
            8:00 AM · Day 1
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Moon className="h-3.5 w-3.5 text-[#b8212f]" aria-hidden="true" />
            Midnight Sprints
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sun className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
            1:00 PM · Day 2
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-[#ffca7a] via-[#770a13] via-50% to-[#fc7a04] shadow-[0_0_16px_rgba(252,122,4,0.65)]" />
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {(tab === 'day1' || tab === 'all') && (
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="font-mono-tech rounded-md bg-[#fc7a04]/15 px-2 py-0.5 text-xs text-[#ff9d42]">
                Day 1
              </span>
              12 Feb 2027
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {DAY_1_SCHEDULE.map((slot, idx) => (
                <SlotRow key={`d1-${idx}`} slot={slot} />
              ))}
            </div>
          </div>
        )}

        {(tab === 'day2' || tab === 'all') && (
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="font-mono-tech rounded-md bg-[#b8212f]/25 px-2 py-0.5 text-xs text-[#ff9d42]">
                Day 2
              </span>
              13 Feb 2027
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {DAY_2_SCHEDULE.map((slot, idx) => (
                <SlotRow key={`d2-${idx}`} slot={slot} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
