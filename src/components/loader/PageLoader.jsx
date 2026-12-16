import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Logo from "../../assets/logo.png"

const FIRST_MIN = 1600
const ROUTE_MIN = 900
const OPEN_MS = 850

const PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72"><g fill="none" stroke="#d3ad59" stroke-width="1.2"><rect x="20" y="20" width="32" height="32"/><rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)"/><circle cx="36" cy="36" r="4"/></g></svg>',
)}")`

const css = `
@keyframes sl-draw { 0% { stroke-dashoffset: 1; } 55%,100% { stroke-dashoffset: 0; } }
@keyframes sl-spin { to { transform: rotate(360deg); } }
@keyframes sl-pulse { 0%,100% { transform: scale(.75); opacity: .65; } 50% { transform: scale(1.15); opacity: 1; } }
@keyframes sl-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes sl-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.sl-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: sl-draw 2.2s ease-in-out infinite; }
.sl-spin { transform-origin: 50% 50%; animation: sl-spin 14s linear infinite; }
.sl-spin-rev { transform-origin: 50% 50%; animation: sl-spin 9s linear infinite reverse; }
.sl-pulse { transform-origin: 50% 50%; animation: sl-pulse 1.6s ease-in-out infinite; }
.sl-bar { transform-origin: left; animation: sl-bar var(--sl-bar) cubic-bezier(.2,.7,.3,1) forwards; }
.sl-rise { animation: sl-rise .6s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .sl-draw, .sl-spin, .sl-spin-rev, .sl-pulse { animation: none; stroke-dashoffset: 0; }
}
`

const Emblem = () => (
  <svg viewBox="0 0 120 120" className="h-28 w-28 max-sm:h-24 max-sm:w-24" aria-hidden="true">
    <g className="sl-spin-rev" fill="none" stroke="#d3ad59" strokeOpacity=".35" strokeWidth="1">
      <circle cx="60" cy="60" r="56" strokeDasharray="2 6" />
    </g>
    <g className="sl-spin" fill="none" stroke="#d3ad59" strokeWidth="2" strokeLinejoin="round">
      <rect className="sl-draw" pathLength="1" x="26" y="26" width="68" height="68" />
      <rect
        className="sl-draw"
        pathLength="1"
        x="26"
        y="26"
        width="68"
        height="68"
        transform="rotate(45 60 60)"
        style={{ animationDelay: ".3s" }}
      />
    </g>
    <circle className="sl-pulse" cx="60" cy="60" r="7" fill="#d3ad59" />
  </svg>
)

const PageLoader = () => {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [phase, setPhase] = useState("cover")
  const [round, setRound] = useState(0)
  const first = useRef(true)

  useEffect(() => {
    const isFirst = first.current
    const min = isFirst ? FIRST_MIN : ROUTE_MIN
    const timers = []
    let cancelled = false

    window.scrollTo(0, 0)
    timers.push(
      setTimeout(() => {
        if (cancelled) return
        setPhase("cover")
        setRound((n) => n + 1)
      }, 0),
    )

    const minDone = new Promise((resolve) => timers.push(setTimeout(resolve, min)))
    const loaded =
      isFirst && document.readyState !== "complete"
        ? new Promise((resolve) => window.addEventListener("load", resolve, { once: true }))
        : Promise.resolve()

    Promise.all([minDone, loaded]).then(() => {
      if (cancelled) return
      setPhase("reveal")
      timers.push(
        setTimeout(() => {
          first.current = false
          setPhase("hidden")
        }, OPEN_MS),
      )
    })

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [pathname])

  useEffect(() => {
    if (phase === "hidden") return
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
    }
  }, [phase])

  const open = phase !== "cover"
  const barMs = (phase === "cover" ? (first.current ? FIRST_MIN : ROUTE_MIN) : 0) + 200

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t("page_loader.aria_label")}
      className={`fixed inset-0 z-[100] overflow-hidden ${phase === "hidden" ? "invisible" : "visible"}`}
      style={{ pointerEvents: phase === "hidden" ? "none" : "auto" }}
    >
      <style>{css}</style>

      {/* Markazdan tashqariga kengayib ochiladigan parda */}
      <div
        className="absolute inset-0 ease-[cubic-bezier(.72,0,.22,1)]"
        style={{
          backgroundImage: "linear-gradient(160deg,#2b4d78 0%,#1f3a5c 55%,#0b1f38 100%)",
          clipPath: open ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
          transitionProperty: "clip-path",
          transitionDuration: `${OPEN_MS}ms`,
        }}
      >
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: PATTERN }} />
      </div>

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center text-white duration-300 ${
          open ? "scale-95 opacity-0" : "opacity-100"
        }`}
      >
        <div className="sl-rise relative flex items-center justify-center">
          <Emblem />
          <img src={Logo} alt="" className="absolute h-12 w-auto object-contain max-sm:h-10" />
        </div>

        <div className="sl-rise" style={{ animationDelay: ".15s" }}>
          <p className="titleFont text-2xl font-semibold tracking-wide max-sm:text-xl">
            {t("page_loader.brand_prefix")} <span className="text-[#d3ad59]">{t("page_loader.brand_highlight")}</span>
          </p>
          <p className="textFont mt-2 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.35em] text-white/60">
            <span className="h-px w-8 bg-[#d3ad59]/70" />
            {t("page_loader.loading_text")}
            <span className="h-px w-8 bg-[#d3ad59]/70" />
          </p>
        </div>

        <div
          className="sl-rise h-[3px] w-56 overflow-hidden rounded-full bg-white/15 max-sm:w-44"
          style={{ animationDelay: ".3s" }}
        >
          <div key={round} className="sl-bar h-full w-full rounded-full bg-[#d3ad59]" style={{ "--sl-bar": `${barMs}ms` }} />
        </div>
      </div>
    </div>
  )
}

export default PageLoader
