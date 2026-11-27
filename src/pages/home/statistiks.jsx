import { useEffect, useRef, useState } from "react"
import stat1 from "../../assets/statt-1.png"
import stat2 from "../../assets/stat-2.png"
import stat3 from "../../assets/stat-3.png"
import stat4 from "../../assets/stat-4.png"
import { Box, Landmark, LibraryBig, Trophy } from "lucide-react"

const StatistiksData = [
  {
    id: 1,
    img: stat1,
    icon: <Landmark />,
    desc: "1000+ yillik yodgorliklar",
    count: "3,200+"
  },
  {
    id: 2,
    img: stat2,
    icon: <Trophy />,
    desc: "Xiva eksklyuziv yodgorliklari",
    count: "500+"
  },
  {
    id: 3,
    img: stat3,
    icon: <Box />,
    desc: "Ipak yo‘li yodgorliklari",
    count: "12,000+"
  },
  {
    id: 4,
    img: stat4,
    icon: <LibraryBig  />,
    desc: "Tadqiqot loyihalari",
    count: "85+"
  }
]

// const roman = ["I", "II", "III", "IV"]

const CountUp = ({ value, duration = 2000 }) => {
  const ref = useRef(null)
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0
  const suffix = value.replace(/[\d,.\s]/g, "") 
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const total = reduceMotion ? 0 : duration

    let raf = 0
    const run = () => {
      const start = performance.now()
      const tick = (now) => {
        const progress = total === 0 ? 1 : Math.min((now - start) / total, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.round(target * eased))
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}

const Statistics = () => {
  return (
    <section className="w-[90%] mx-auto my-30">
      <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6">
        {StatistiksData.map((st) => (
          <article
            key={st.id}
            className="group relative bg-white rounded-xl border border-[#eadfc4] pt-10 pb-8 px-6 text-center overflow-hidden"
          >
            <span className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#d3ad59] via-[#f0d58a] to-[#d3ad59]" />

            <span className="absolute -bottom-6 -right-6 text-[#286dc0]/15 select-none pointer-events-none [&>svg]:w-[120px] [&>svg]:h-[120px] [&>svg]:stroke-[1.5]">
              {st.icon}
            </span>

            <div className="relative mx-auto w-[88px] h-[88px] flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border-2 border-dashed border-[#d3ad59] " />
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d3ad59] via-[#f0d58a] to-[#d3ad59] flex items-center justify-center shadow-md">
                <img className="w-[55%] h-[55%] object-contain" src={st.img} alt="" />
              </div>
            </div>

            <h5 className="relative mt-6 titleFont font-bold text-[42px] max-sm:text-[40px] leading-none text-[#2b4d78]">
              <CountUp value={st.count} />
            </h5>

            <p className="relative textFont mt-3 text-[#d3ad59] min-h-[48px]">{st.desc}</p>

          
          </article>
        ))}
      </div>
    </section>
  )
}

export default Statistics
