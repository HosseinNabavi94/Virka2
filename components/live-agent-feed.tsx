"use client"

import { useEffect, useState, useRef } from "react"

const KINDS = ["سفارش", "رزرو", "پرسش", "پیگیری", "پشتیبانی"]

const TASKS = [
  "ثبت سفارش پیتزا مخصوص",
  "رزرو میز برای ۴ نفر",
  "پاسخ به ساعت کاری",
  "ثبت آدرس و شماره تماس",
  "اعلام مبلغ نهایی سفارش",
  "هماهنگی زمان ارسال",
  "معرفی پیشنهاد ویژه امروز",
  "پاسخ به شرایط ارسال",
  "پیگیری وضعیت سفارش",
  "تأیید نهایی رزرو",
  "معرفی منوی صبحانه",
  "ثبت سفارش نوشیدنی گرم",
  "راهنمایی مسیر رستوران",
  "پاسخ به سوال قیمت",
]

const BRANCHES = ["شعبه ونک", "شعبه سعادت‌آباد", "شعبه تجریش", "شعبه مرکزی", "شعبه نیاوران"]
const STATUSES = [
  { label: "فعال",   color: "#4ade80" },
  { label: "فعال",   color: "#4ade80" },
  { label: "فعال",   color: "#4ade80" },
  { label: "در صف",  color: "#facc15" },
  { label: "پایان",  color: "#60a5fa" },
]

type AgentRow = {
  id: string
  kind: string
  task: string
  branch: string
  status: typeof STATUSES[number]
  progress: number
  key: number
}

function randomRow(key: number): AgentRow {
  return {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    kind: KINDS[Math.floor(Math.random() * KINDS.length)],
    task: TASKS[Math.floor(Math.random() * TASKS.length)],
    branch: BRANCHES[Math.floor(Math.random() * BRANCHES.length)],
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    progress: Math.floor(Math.random() * 85 + 10),
    key,
  }
}

// Animated progress bar that slowly ticks forward
function ProgressBar({ initial }: { initial: number }) {
  const [pct, setPct] = useState(initial)
  const rafRef = useRef<number>(0)
  const pctRef = useRef(initial)

  useEffect(() => {
    const tick = () => {
      pctRef.current = Math.min(99, pctRef.current + 0.015)
      setPct(Math.round(pctRef.current))
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div style={{ width: "100%", height: 2, background: "rgba(0,0,0,0.08)", borderRadius: 9 }}>
      <div style={{
        height: "100%", borderRadius: 9,
        width: `${pct}%`,
        background: "rgba(0,0,0,0.35)",
        transition: "width 0.5s linear",
      }} />
    </div>
  )
}

// Stable seed rows — same on server and client, no random values
const SEED_ROWS: AgentRow[] = [
  { id: "A1B2C3", kind: "سفارش",  task: "اعلام مبلغ نهایی سفارش",   branch: "شعبه ونک",       status: STATUSES[0], progress: 42, key: 0 },
  { id: "D4E5F6", kind: "رزرو",   task: "رزرو میز برای ۴ نفر",     branch: "شعبه سعادت‌آباد", status: STATUSES[0], progress: 67, key: 1 },
  { id: "G7H8I9", kind: "پرسش",   task: "پاسخ به شرایط ارسال",     branch: "شعبه مرکزی",     status: STATUSES[3], progress: 18, key: 2 },
  { id: "J0K1L2", kind: "سفارش",  task: "ثبت سفارش پیتزا مخصوص",   branch: "شعبه تجریش",     status: STATUSES[0], progress: 55, key: 3 },
  { id: "M3N4O5", kind: "پیگیری", task: "پیگیری وضعیت سفارش",      branch: "شعبه نیاوران",   status: STATUSES[0], progress: 80, key: 4 },
  { id: "P6Q7R8", kind: "رزرو",   task: "تأیید نهایی رزرو",        branch: "شعبه ونک",       status: STATUSES[4], progress: 99, key: 5 },
]

const GRID = "68px 1fr 92px 60px"

export function LiveAgentFeed() {
  const [rows, setRows] = useState<AgentRow[]>(SEED_ROWS)
  const keyRef = useRef(100)

  useEffect(() => {
    // Hydrate with random data only after client mount
    setRows(Array.from({ length: 6 }, (_, i) => randomRow(i)))

    const t = setInterval(() => {
      keyRef.current++
      setRows(prev => [...prev.slice(1), randomRow(keyRef.current)])
    }, 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <div dir="rtl" style={{
      border: "1px solid rgba(0,0,0,0.08)",
      borderRadius: 16,
      overflow: "hidden",
      background: "rgba(255,255,255,0.7)",
    }}>
      {/* Table header */}
      <div style={{
        display: "grid",
        gridTemplateColumns: GRID,
        padding: "8px 16px",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        background: "rgba(0,0,0,0.03)",
      }}>
        {["نوع", "جزئیات تماس", "شعبه", "وضعیت"].map(h => (
          <span key={h} style={{ fontSize: 9, color: "rgba(0,0,0,0.30)" }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div style={{ overflow: "hidden" }}>
        {rows.map((row, i) => (
          <div
            key={row.key}
            style={{
              display: "grid",
              gridTemplateColumns: GRID,
              padding: "10px 16px",
              borderBottom: "1px solid rgba(0,0,0,0.04)",
              gap: 8,
              alignItems: "center",
              animation: i === rows.length - 1 ? "rowSlideIn 0.4s cubic-bezier(0.16,1,0.3,1) both" : "none",
            }}
          >
            {/* Kind + id */}
            <div>
              <div style={{ fontSize: 10, color: "rgba(0,0,0,0.65)", marginBottom: 1 }}>{row.kind}</div>
              <div dir="ltr" style={{ fontSize: 8, fontFamily: "var(--font-mono)", color: "rgba(0,0,0,0.25)", textAlign: "right" }}>#{row.id}</div>
            </div>

            {/* Task + progress */}
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontSize: 10, color: "rgba(0,0,0,0.50)", lineHeight: 1.4, marginBottom: 5,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>{row.task}</div>
              <ProgressBar initial={row.progress} />
            </div>

            {/* Branch */}
            <div style={{ fontSize: 9, color: "rgba(0,0,0,0.35)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.branch}</div>

            {/* Status */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{
                width: 5, height: 5, borderRadius: "50%",
                background: row.status.color,
                boxShadow: row.status.label === "فعال" ? `0 0 6px ${row.status.color}` : "none",
                animation: row.status.label === "فعال" ? "statusPulse 2s ease-in-out infinite" : "none",
                flexShrink: 0,
              }} />
              <span style={{ fontSize: 9, color: "rgba(0,0,0,0.35)" }}>{row.status.label}</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes rowSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes statusPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}

export function LiveAgentCounter() {
  const [count, setCount] = useState(3847)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const t = setInterval(() => {
      setCount(v => v + Math.floor(Math.random() * 3 - 1))
    }, 1200)
    return () => clearInterval(t)
  }, [])

  return (
    <span style={{
      fontFamily: "var(--font-sans)",
      fontSize: "clamp(3rem, 6vw, 5rem)",
      fontWeight: 300,
      color: "rgba(0,0,0,0.85)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      transition: "color 0.3s ease",
    }}>
      {mounted ? count.toLocaleString("fa-IR") : "۳٬۸۴۷"}
    </span>
  )
}
