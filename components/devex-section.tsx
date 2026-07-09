"use client"

import { useState, useEffect } from "react"

type Line = { who: "v" | "c" | "note"; text: string }

type Scenario = {
  num: string
  title: string
  desc: string
  channel: string
  lines: Line[]
}

const SCENARIOS: Scenario[] = [
  {
    num: "۰۱",
    title: "سفارش غذا",
    desc: "ثبت سفارش تلفنی",
    channel: "تماس ورودی · سفارش غذا",
    lines: [
      { who: "v", text: "سلام، به رستوران خوش آمدید. بفرمایید." },
      { who: "c", text: "یک پیتزا پپرونی بزرگ می‌خواستم." },
      { who: "v", text: "حتماً. نوشیدنی هم اضافه کنم؟" },
      { who: "c", text: "بله، یک نوشابه." },
      { who: "note", text: "سفارش ثبت شد — ۲۸۵٬۰۰۰ تومان" },
      { who: "v", text: "آدرس را بفرمایید تا ثبت کنم." },
    ],
  },
  {
    num: "۰۲",
    title: "رزرو میز",
    desc: "هماهنگی زمان و تعداد",
    channel: "تماس ورودی · رزرو میز",
    lines: [
      { who: "c", text: "برای امشب میز می‌خواستم." },
      { who: "v", text: "برای چند نفر و ساعت چند؟" },
      { who: "c", text: "چهار نفر، ساعت ۹." },
      { who: "v", text: "ساعت ۹ تکمیل است؛ ۸:۳۰ یا ۹:۳۰ خالی داریم." },
      { who: "c", text: "۹:۳۰ خوب است." },
      { who: "note", text: "رزرو ۴ نفره برای ۹:۳۰ ثبت شد" },
    ],
  },
  {
    num: "۰۳",
    title: "پرسش‌های رایج",
    desc: "ساعت کاری، آدرس، منو",
    channel: "تماس ورودی · پرسش‌های رایج",
    lines: [
      { who: "c", text: "تا ساعت چند باز هستید؟" },
      { who: "v", text: "امروز تا ۱۲ شب باز هستیم." },
      { who: "c", text: "ارسال هم دارید؟" },
      { who: "v", text: "بله، تا شعاع ۵ کیلومتر ارسال داریم." },
      { who: "c", text: "هزینه ارسال چقدر است؟" },
      { who: "v", text: "هزینه ارسال ۳۵٬۰۰۰ تومان است." },
    ],
  },
  {
    num: "۰۴",
    title: "پیگیری سفارش",
    desc: "وضعیت و زمان ارسال",
    channel: "تماس ورودی · پیگیری سفارش",
    lines: [
      { who: "c", text: "سفارش من کی می‌رسد؟" },
      { who: "v", text: "شماره سفارش‌تان را بفرمایید." },
      { who: "c", text: "۱۰۴۲." },
      { who: "note", text: "سفارش ۱۰۴۲ — آماده و تحویل پیک" },
      { who: "v", text: "زمان تقریبی رسیدن: ۱۵ دقیقه." },
      { who: "c", text: "عالی، ممنون." },
    ],
  },
]

function DialogueLine({ line }: { line: Line }) {
  if (line.who === "note") {
    return (
      <div className="my-1.5 inline-flex items-center gap-2 rounded-md bg-black/[0.05] px-2.5 py-1 text-[12px] text-black/45">
        <span className="w-1 h-1 rounded-full bg-emerald-500/70 shrink-0" />
        {line.text}
      </div>
    )
  }
  const isV = line.who === "v"
  return (
    <div className="flex gap-3 items-start">
      <span
        className={`shrink-0 text-[12px] mt-0.5 ${isV ? "text-[#111]/75 font-medium" : "text-black/35"}`}
        style={{ minWidth: 44 }}
      >
        {isV ? "ویرکا" : "مشتری"}
      </span>
      <span className={`text-[13px] leading-7 ${isV ? "text-black/75" : "text-black/50"}`}>{line.text}</span>
    </div>
  )
}

export function DevExSection() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)

  function selectStep(i: number) {
    if (i === active) return
    setVisible(false)
    setTimeout(() => {
      setActive(i)
      setVisible(true)
    }, 180)
  }

  // Auto-advance every 3.2s
  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setActive(prev => (prev + 1) % SCENARIOS.length)
        setVisible(true)
      }, 180)
    }, 3200)
    return () => clearInterval(t)
  }, [])

  const step = SCENARIOS[active]

  return (
    <section id="devex" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.06] text-[11px] text-black/40">
            گفتگوی واقعی
          </div>
          <h2 className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.25]">
            ساخته‌شده برای مشتری شما،<br />دوست‌داشتنی برای کسب‌وکارتان.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
          {/* 4 clickable scenario cards */}
          <div className="flex flex-col gap-3">
            {SCENARIOS.map((s, i) => (
              <button
                key={s.num}
                onClick={() => selectStep(i)}
                className="flex-1 text-right rounded-2xl border transition-all duration-200 p-6 group"
                style={{
                  background: active === i ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.7)",
                  borderColor: active === i ? "rgba(0,0,0,0.12)" : "rgba(0,0,0,0.06)",
                  boxShadow: active === i
                    ? "0 1px 3px rgba(0,0,0,0.06)"
                    : "0 1px 2px rgba(0,0,0,0.03)",
                }}
              >
                <div className="flex gap-4 items-start">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-light shrink-0 transition-colors duration-200"
                    style={{
                      background: active === i ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.04)",
                      color: active === i ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.35)",
                    }}
                  >
                    {s.num}
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-sm font-light transition-colors duration-200"
                      style={{ color: active === i ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.5)" }}
                    >
                      {s.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.28)" }}>{s.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Fixed-size conversation panel */}
          <div
            className="lg:col-span-2 rounded-2xl border border-black/[0.06] p-8 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.7)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              minHeight: "360px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5 shrink-0">
              <div
                className="text-[12px] transition-all duration-200"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(4px)",
                  transition: "opacity 200ms ease, filter 200ms ease",
                  color: "rgba(0,0,0,0.35)",
                }}
              >
                {step.channel}
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(d => (
                  <div
                    key={d}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      background: d === active % 3 ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.08)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Conversation block — fixed height, content doesn't affect layout */}
            <div className="flex-1 rounded-xl p-6 overflow-hidden" style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}>
              <div
                className="flex flex-col gap-2.5"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(6px)",
                  transform: visible ? "translateY(0)" : "translateY(6px)",
                  transition: "opacity 220ms cubic-bezier(0.16,1,0.3,1), filter 220ms cubic-bezier(0.16,1,0.3,1), transform 220ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {step.lines.map((line, i) => (
                  <DialogueLine key={i} line={line} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
