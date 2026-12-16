import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import stat1 from "../../assets/statt-1.png"
import stat2 from "../../assets/stat-2.png"
import stat3 from "../../assets/stat-3.png"
import stat4 from "../../assets/stat-4.png"
import { Box, Landmark, LibraryBig, Trophy } from "lucide-react"

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

const CountUp = ({ value, start, duration = 2200 }) => {
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0
  const suffix = value.replace(/[\d,.\s]/g, "")
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!start) return
    const total = reducedMotion() ? 0 : duration
    let raf = 0
    const begin = performance.now()
    const tick = (now) => {
      const progress = total === 0 ? 1 : Math.min((now - begin) / total, 1)
      setDisplay(Math.round(target * (1 - Math.pow(1 - progress, 4))))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, target, duration])

  return (
    <span className="tabular-nums">
      {display.toLocaleString("en-US")}
      <span className="text-[#d3ad59]">{suffix}</span>
    </span>
  )
}

const Corner = ({ className }) => <span className={`absolute h-4 w-4 border-[#d3ad59] ${className}`} aria-hidden="true" />

const Ornament = () => (
  <span className="flex items-center justify-center gap-3 text-[#d3ad59]" aria-hidden="true">
    <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#d3ad59]" />
    <span className="text-sm">❖</span>
    <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#d3ad59]" />
  </span>
)

const Statistics = () => {
  const { t } = useTranslation()
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  const StatistiksData = [
    { id: 1, img: stat1, icon: <Landmark />, desc: t("statistics.items.stat_1"), count: "3,200+" },
    { id: 2, img: stat2, icon: <Trophy />, desc: t("statistics.items.stat_2"), count: "500+" },
    { id: 3, img: stat3, icon: <Box />, desc: t("statistics.items.stat_3"), count: "12,000+" },
    { id: 4, img: stat4, icon: <LibraryBig />, desc: t("statistics.items.stat_4"), count: "85+" },
  ]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#f6f1e6] py-24 max-sm:py-16">
      <svg className="pointer-events-none absolute inset-0 h-full w-full text-[#1f3a5c] opacity-[0.06]" aria-hidden="true">
        <defs>
          <pattern id="stats-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="20" y="20" width="32" height="32" />
              <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
              <circle cx="36" cy="36" r="4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#stats-pattern)" />
      </svg>

      <div className="relative mx-auto w-[90%] max-w-[1280px]">
        <div
          className={`mb-14 text-center duration-700 max-sm:mb-10 ${inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        >
          <p className="titleFont text-xs font-semibold uppercase tracking-[0.4em] text-[#b8913c]">{t("statistics.museum_label")}</p>
          <h2 className="titleFont mt-3 text-4xl font-semibold text-[#1f3a5c] max-sm:text-3xl">{t("statistics.title")}</h2>
          <div className="mt-5">
            <Ornament />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-7 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {StatistiksData.map((st, i) => (
            <div
              key={st.id}
              className={`duration-700 ease-out ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${i * 130}ms` }}
            >
              <article className="group relative h-full overflow-hidden rounded-2xl bg-white px-6 pb-9 pt-12 text-center shadow-[0_20px_40px_-24px_rgba(31,58,92,0.45)] ring-1 ring-[#d3ad59]/40 duration-500 hover:-translate-y-2 hover:shadow-[0_30px_50px_-22px_rgba(31,58,92,0.55)] hover:ring-[#d3ad59]">
                <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#b8913c] via-[#f0d58a] to-[#b8913c]" />
                <span className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d3ad59]/25" />
                <Corner className="left-4 top-5 border-l border-t" />
                <Corner className="right-4 top-5 border-r border-t" />
                <Corner className="bottom-4 left-4 border-b border-l" />
                <Corner className="bottom-4 right-4 border-b border-r" />

                <span className="pointer-events-none absolute -bottom-8 -right-8 select-none text-[#d3ad59]/15 duration-500 group-hover:scale-110 group-hover:text-[#d3ad59]/25 [&>svg]:h-[130px] [&>svg]:w-[130px] [&>svg]:stroke-[1.2]">
                  {st.icon}
                </span>

                <div className="relative mx-auto flex h-[104px] w-[104px] items-center justify-center">
                  <span className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border-2 border-dashed border-[#d3ad59]/70" />
                  <span className="absolute inset-2 rounded-full bg-[#d3ad59]/15" />
                  <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-br from-[#f0d58a] via-[#d3ad59] to-[#b8913c] shadow-[0_10px_20px_-8px_#b8913c] duration-500 group-hover:scale-110">
                    <img className="h-[52%] w-[52%] object-contain" src={st.img} alt="" />
                  </div>
                </div>

                <h3 className="titleFont relative mt-7 bg-gradient-to-b from-[#2b4d78] to-[#1f3a5c] bg-clip-text text-[46px] font-bold leading-none text-transparent max-sm:text-[42px]">
                  <CountUp value={st.count} start={inView} />
                </h3>

                <span className="relative mx-auto mt-5 block h-px w-10 bg-[#d3ad59] duration-500 group-hover:w-20" />

                <p className="textFont relative mt-4 min-h-[48px] text-[15px] leading-snug text-[#1f3a5c]/75">{st.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Statistics
