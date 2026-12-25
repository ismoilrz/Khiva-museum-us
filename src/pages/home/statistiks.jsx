import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Box, Landmark, LibraryBig, Trophy } from "lucide-react"

const CountUp = ({ value, duration = 1200 }) => {
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0
  const suffix = value.replace(/[\d,.\s]/g, "")
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    const begin = performance.now()
    const tick = (now) => {
      const progress = reduced ? 1 : Math.min(Math.max((now - begin) / duration, 0), 1)
      setDisplay(Math.round(target * (1 - Math.pow(1 - progress, 4))))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])

  return (
    <span className="tabular-nums">
      {display.toLocaleString("en-US")}
      <span className="text-[#d3ad59]">{suffix}</span>
    </span>
  )
}

const stats = [
  { key: "stat_1", Icon: Landmark, count: "3,200+", image: "https://uzbekistan.travel/storage/app/media/fed/cropped-images/shutterstock_526336663-0-0-0-0-1582805758.jpg" },
  { key: "stat_2", Icon: Trophy, count: "500+", image: "https://uzbekistan.travel/storage/app/media/fed/xiva/cropped-images/shkatulkitashkent-0-0-0-0-1583745658.jpg" },
  { key: "stat_3", Icon: Box, count: "12,000+", image: "https://avatars.mds.yandex.net/get-altay/18135344/2a0000019ab9f73c2570f048e9c194ad563a/L_height" },
  { key: "stat_4", Icon: LibraryBig, count: "85+", image: "https://api.infoedu.uz/wp-content/uploads/2026/10/clipboard-image-1791875277.webp" },
]

// Kartalar taxlami: o'tganlari chapda, navbatdagilari o'ngda ko'rinib turadi
const cardStyle = (offset) => {
  const depth = Math.abs(offset)
  const side = Math.sign(offset)
  return {
    transform: `translateX(${side * depth * 5.5}%) rotate(${side * depth * 2.5}deg) scale(${1 - depth * 0.07})`,
    zIndex: stats.length - depth,
  }
}

// Orqa fon: ingichka girih naqshi va yumshoq ranglar
const Backdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(0,103,200,0.14),transparent_55%),radial-gradient(circle_at_10%_90%,rgba(211,173,89,0.18),transparent_45%)]" />
    <svg className="absolute inset-0 h-full w-full text-[#0067c8] opacity-[0.09]">
      <defs>
        <pattern id="stat-girih" width="96" height="96" patternUnits="userSpaceOnUse">
          <path
            fill="none"
            stroke="currentColor"
            d="M28 28H68V68H28Z M48 19.7L76.3 48L48 76.3L19.7 48Z M48 0V19.7 M48 76.3V96 M0 48H19.7 M76.3 48H96 M0 0L28 28 M96 0L68 28 M0 96L28 68 M96 96L68 68"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#stat-girih)" />
    </svg>
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d3ad59] to-transparent" />
  </div>
)

const Statistics = () => {
  const { t } = useTranslation()
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  // Scroll qayergacha borganiga qarab faol ko'rsatkichni tanlaydi
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const progress = Math.min(Math.max(-rect.top / total, 0), 0.999)
      setActive(Math.floor(progress * stats.length))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const goTo = (i) => {
    const rect = ref.current.getBoundingClientRect()
    const total = rect.height - window.innerHeight
    window.scrollTo({ top: window.scrollY + rect.top + (total * (i + 0.5)) / stats.length, behavior: "smooth" })
  }

  const current = stats[active]

  return (
    <section ref={ref} className="relative bg-white" style={{ height: `${stats.length * 70 + 100}vh` }}>
      <h2 className="sr-only">{t("statistics.title")}</h2>

      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-[#f7faff] pt-20">
        <Backdrop />

        <div className="container relative">
          <div className="grid grid-cols-2 items-center gap-12 max-lg:grid-cols-1 max-lg:gap-6">
            {/* Matn va raqam */}
            <div className="max-lg:order-2 max-lg:text-center">
              <div className="flex items-center gap-3 max-lg:justify-center">
                <span className="h-px w-10 bg-[#d3ad59]" />
                <p className="titleFont text-lg font-semibold text-[#12365c] max-sm:text-base">{t("statistics.title")}</p>
              </div>

              <div key={current.key} className="st-in">
                <p className="titleFont mt-6 text-8xl font-bold leading-none text-[#0067c8] max-lg:mt-3 max-sm:text-6xl">
                  <CountUp value={current.count} />
                </p>
                <h3 className="titleFont mt-4 text-2xl font-semibold text-[#12365c] max-sm:mt-2 max-sm:text-lg">
                  {t(`statistics.items.${current.key}`)}
                </h3>
              </div>
            </div>

            {/* Rasmlar taxlami */}
            <div className="relative h-[46vh] max-h-[420px] max-lg:order-1 max-lg:h-[30vh]">
              {stats.map(({ key, image, Icon }, i) => (
                <div
                  key={key}
                  style={cardStyle(i - active)}
                  className="absolute inset-y-0 left-[11%] right-[11%] origin-bottom overflow-hidden rounded-3xl border-4 border-white bg-[#0067c8] shadow-[0_24px_50px_-24px_rgba(18,54,92,0.55)] transition-transform duration-700 ease-out motion-reduce:transition-none max-sm:rounded-2xl"
                >
                  <Icon size={96} strokeWidth={1} aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/40" />
                  <img
                    src={image}
                    alt=""
                    onError={(e) => (e.currentTarget.style.display = "none")}
                    className="relative h-full w-full object-cover"
                  />
                  {/* Orqadagi kartalar biroz xiralashadi */}
                  <span className={`absolute inset-0 bg-[#0b3561] transition-opacity duration-700 ${i === active ? "opacity-0" : "opacity-35"}`} />
                  <span className="titleFont absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0067c8]">
                    {i + 1} / {stats.length}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Barcha ko'rsatkichlar: bosilsa o'sha kartaga o'tadi */}
          <div className="mt-12 grid grid-cols-4 gap-4 max-lg:mt-6 max-sm:gap-2">
            {stats.map(({ key, Icon, count }, i) => {
              const isActive = i === active
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={isActive}
                  className={`relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl p-4 text-left duration-300 max-lg:flex-col max-lg:gap-1 max-lg:p-2 max-lg:text-center ${
                    isActive ? "bg-white shadow-[0_12px_30px_-18px_rgba(0,103,200,0.6)]" : "bg-white/50 hover:bg-white"
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-[#d3ad59] transition-transform duration-500 ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl duration-300 max-sm:h-8 max-sm:w-8 ${
                      isActive ? "bg-[#0067c8] text-white" : "bg-[#0067c8]/10 text-[#0067c8]"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="titleFont block text-xl font-bold text-[#12365c] max-sm:text-sm">{count}</span>
                    <span className="textFont block truncate text-[13px] text-[#12365c]/65 max-lg:hidden">{t(`statistics.items.${key}`)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes st-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .st-in { animation: st-in .5s ease-out; }
        @media (prefers-reduced-motion: reduce) { .st-in { animation: none; } }
      `}</style>
    </section>
  )
}

export default Statistics