import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '../data/hacktrix'

export function FaqSection() {
  const [openId, setOpenId] = useState<string>('01')

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#b8212f] uppercase">
        07 · Quick Answers
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
        FAQ
      </h2>
      <p className="mt-2 text-sm text-white/70 sm:text-base">
        Quick answers before you register.
      </p>

      <div className="mt-6 space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id
          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border transition ${
                isOpen
                  ? 'border-[#fc7a04]/45 bg-[#fc7a04]/[0.06]'
                  : 'border-white/10 bg-white/[0.025] hover:border-white/20'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[#ff9d42]">
                    {item.id}
                  </span>
                  <span className="text-sm font-semibold text-white sm:text-[15px]">
                    {item.q}
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#fc7a04]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-white/8 px-5 pt-3 pb-4 text-sm leading-relaxed text-white/75">
                  {item.a}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
