import { useState } from 'react'
import { RefreshCw, Sparkles } from 'lucide-react'
import { HOW_IT_WORKS_STEPS, OPEN_SPARK_PROMPTS } from '../data/hacktrix'

export function HowItWorksSection() {
  const [promptIndex, setPromptIndex] = useState(0)
  const [spinning, setSpinning] = useState(false)

  const current = OPEN_SPARK_PROMPTS[promptIndex]

  const spinPrompt = () => {
    setSpinning(true)
    setPromptIndex((prev) => (prev + 1) % OPEN_SPARK_PROMPTS.length)
    window.setTimeout(() => setSpinning(false), 320)
  }

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#fc7a04] uppercase">
        02 · Process &amp; Problem Choice
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
        How it works
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {HOW_IT_WORKS_STEPS.map((item) => (
          <div
            key={item.step}
            className="relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-5"
          >
            <span
              className="font-mono-tech inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-[#07070a]"
              style={{ backgroundColor: item.accent }}
            >
              {item.step}
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* No problem statements callout + interactive OPEN SPARK spinner */}
      <div className="mt-7 rounded-2xl border border-[#fc7a04]/30 bg-gradient-to-br from-[#fc7a04]/10 via-[#0d0e17]/90 to-[#770a13]/14 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white sm:text-base">
              No problem statements are given. You choose the problem.
            </p>
            <p className="mt-1 font-mono-tech text-[11px] tracking-[0.18em] text-[#ff9d42] uppercase">
              OPEN SPARK · {current.track}
            </p>
          </div>

          <button
            type="button"
            onClick={spinPrompt}
            className="inline-flex items-center gap-2 rounded-xl bg-[#fc7a04] px-4 py-2 text-xs font-semibold text-[#07070a] transition hover:bg-[#ff9d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 transition-transform duration-300 ${spinning ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
            Spin prompt
          </button>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 bg-[#07070a]/60 px-4 py-3.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#fc7a04]" aria-hidden="true" />
          <p className="text-sm font-medium text-white/90 sm:text-base">
            {current.prompt}
          </p>
        </div>
      </div>
    </div>
  )
}
