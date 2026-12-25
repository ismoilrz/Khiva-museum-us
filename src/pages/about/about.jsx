import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { ArrowRight, Target, Gem, ScrollText } from "lucide-react"
import HomeIntro from "../home/homeIntro"

const Divider = ({ className = "" }) => (
  <span className={`flex items-center justify-center gap-3 text-[#d3ad59] ${className}`}>
    <span className="h-px w-16 bg-[#d3ad59]" />
    <span className="text-sm">❖</span>
    <span className="h-px w-16 bg-[#d3ad59]" />
  </span>
)

/* Bo'lim sarlavhasi */
const SectionTitle = ({ eyebrow, title }) => (
  <div className="mb-12 text-center max-sm:mb-8">
    <span className="textFont text-xs uppercase tracking-[0.35em] text-[#9a772b]">{eyebrow}</span>
    <h2 className="titleFont mt-2 text-4xl font-semibold text-[#12365c] max-sm:text-3xl">{title}</h2>
    <Divider className="mt-4" />
  </div>
)

/* Girih to'ri (fon uchun) */
const Pattern = ({ id, className }) => (
  <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
    <defs>
      <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor">
          <path d="M36 36H84V84H36Z M60 26L94 60L60 94L26 60Z" />
          <path d="M60 44L65 55L76 60L65 65L60 76L55 65L44 60L55 55Z" />
          <path d="M60 0V26 M60 94V120 M0 60H26 M94 60H120 M0 0L36 36 M120 0L84 36 M0 120L36 84 M120 120L84 84" />
          <path d="M0 14L14 0 M106 0L120 14 M120 106L106 120 M14 120L0 106" />
          <circle cx="60" cy="60" r="24" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
)

/* Katta koshin medalyoni */
const Medallion = ({ className }) => (
  <svg
    viewBox="-100 -100 200 200"
    aria-hidden="true"
    className={`pointer-events-none absolute h-[460px] w-[460px] max-sm:h-[260px] max-sm:w-[260px] ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="0.6"
  >
    {[0, 22.5, 45, 67.5].map((deg) => (
      <rect key={deg} x="-62" y="-62" width="124" height="124" transform={`rotate(${deg})`} />
    ))}
    {[96, 90, 48, 40, 14].map((r) => (
      <circle key={r} r={r} />
    ))}
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d="M0 -90C9 -76 9 -62 0 -48C-9 -62 -9 -76 0 -90Z M0 -40L5 -26L0 -14L-5 -26Z" transform={`rotate(${i * 22.5})`} />
    ))}
  </svg>
)

/* Koshin hoshiyasi */
const Frieze = ({ id, className }) => (
  <svg aria-hidden="true" className={`pointer-events-none absolute inset-x-0 h-5 w-full text-[#d3ad59] opacity-70 ${className}`}>
    <defs>
      <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
        <path fill="none" stroke="currentColor" d="M0 10L10 2L20 10L30 2L40 10 M0 10L10 18L20 10L30 18L40 10 M7 10L10 7L13 10L10 13Z M27 10L30 7L33 10L30 13Z M0 0.5H40 M0 19.5H40" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
)

const About = () => {
  const { t } = useTranslation()

  const HISTORY = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    year: t(`about_page.history.items.item_${n}.year`),
    title: t(`about_page.history.items.item_${n}.title`),
    text: t(`about_page.history.items.item_${n}.text`),
  }))

  const VALUES = [
    { key: "mission", icon: Target },
    { key: "values", icon: Gem },
    { key: "goal", icon: ScrollText },
  ].map(({ key, icon }) => ({
    icon,
    title: t(`about_page.values.items.${key}.title`),
    text: t(`about_page.values.items.${key}.text`),
  }))

  const DOORS = [
    {
      to: "/contact",
      label: t("about_page.cta.contact"),
      image: "https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg",
    },
    {
      to: "/collection",
      label: t("about_page.cta.view_collection"),
      image: "https://uzbekistan.travel/storage/app/media/fed/xiva/cropped-images/shkatulkitashkent-0-0-0-0-1583745658.jpg",
    },
  ]

  const card =
    "group relative overflow-hidden rounded-2xl border border-[#0067c8]/10 bg-white shadow-[0_10px_30px_-18px_rgba(0,103,200,0.45)] duration-300 hover:-translate-y-1 hover:border-[#d3ad59]"

  return (
    <section>
      {/* Banner */}
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img className="h-full w-full scale-105 object-cover blur-[3px]" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#12365c]/75 via-[#12365c]/55 to-[#12365c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#f0d58a]">{t("about_page.banner.eyebrow")}</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">{t("about_page.banner.title")}</h1>
          <Divider className="mt-4" />
        </div>
        <Frieze id="about-banner-frieze" className="bottom-0 z-20" />
      </div>

      <HomeIntro />

      {/* 1. Tarix (vaqt chizig'i) */}
      <div className="relative overflow-hidden bg-[#f7faff] py-20 max-sm:py-14">
        <Pattern id="about-history-pattern" className="text-[#0067c8] opacity-[0.09]" />
        <Medallion className="-right-40 top-24 text-[#0067c8] opacity-10" />
        <Medallion className="-left-44 bottom-24 text-[#d3ad59] opacity-25" />

        <div className="container relative">
          <SectionTitle eyebrow={t("about_page.history.eyebrow")} title={t("about_page.history.title")} />

          <div className="relative mx-auto max-w-4xl">
            {/* Markaziy chiziq */}
            <span className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#d3ad59] via-[#d3ad59]/60 to-transparent max-md:left-5" />

            <div className="flex flex-col gap-10 max-sm:gap-8">
              {HISTORY.map((h, i) => {
                const left = i % 2 === 0
                return (
                  <div key={h.year} className={`relative flex items-center max-md:pl-14 ${left ? "md:justify-start" : "md:justify-end"}`}>
                    {/* Nuqta */}
                    <span className="absolute left-1/2 top-1/2 z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center border-2 border-[#d3ad59] bg-white max-md:left-5">
                      <span className="h-2 w-2 bg-[#0067c8]" />
                    </span>

                    <article className={`${card} w-[46%] p-6 max-md:w-full max-sm:p-5 ${left ? "md:text-right" : ""}`}>
                      <span className="titleFont inline-block rounded-full bg-[#0067c8] px-4 py-1 text-sm font-semibold text-white">{h.year}</span>
                      <h3 className="titleFont mt-3 text-xl font-semibold text-[#12365c] duration-200 group-hover:text-[#0067c8]">{h.title}</h3>
                      <p className="textFont mt-2 text-[15px] leading-relaxed text-[#12365c]/70">{h.text}</p>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Qadriyatlar */}
      <div className="relative overflow-hidden bg-white py-20 max-sm:py-14">

        <div className="container relative">
          <SectionTitle eyebrow={t("about_page.values.eyebrow")} title={t("about_page.values.title")} />

          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="relative overflow-hidden rounded-2xl border border-[#0067c8]/10 bg-white p-8 text-center shadow-[0_10px_30px_-18px_rgba(0,103,200,0.45)]">
                <Icon size={128} strokeWidth={1} aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 text-[#0067c8]/[0.07]" />
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-[#d3ad59]/10 text-[#9a772b] ring-1 ring-inset ring-[#d3ad59]/30">
                  <Icon size={28} />
                </span>
                <h3 className="titleFont relative mt-5 text-2xl font-semibold text-[#0067c8]">{title}</h3>
                <span className="relative mx-auto my-3 block h-px w-16 bg-[#d3ad59]" />
                <p className="textFont relative text-[15px] leading-relaxed text-[#12365c]/70">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Ikki ravoq: aloqa va kolleksiya */}
      <div className="bg-gradient-to-b from-[#f7faff] to-white py-24 max-sm:py-16">
        {/* Peshtoq shakli */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="about-arch" clipPathUnits="objectBoundingBox">
            <path d="M0 1V0.4C0 0.2 0.28 0.14 0.5 0C0.72 0.14 1 0.2 1 0.4V1Z" />
          </clipPath>
        </svg>

        <div className="container text-center">
          <span className="textFont text-xs uppercase tracking-[0.35em] text-[#9a772b]">{t("about_page.cta.eyebrow")}</span>
          <h2 className="titleFont mx-auto mt-3 max-w-2xl text-4xl font-semibold leading-snug text-[#12365c] max-sm:text-3xl">
            {t("about_page.cta.title")}
          </h2>
          <p className="textFont mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#12365c]/70">{t("about_page.cta.description")}</p>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-8 max-sm:mt-8 max-sm:max-w-xs max-sm:grid-cols-1">
            {DOORS.map(({ to, label, image }) => (
              <Link key={to} to={to} className="group relative block aspect-[3/4] focus-visible:outline-2 focus-visible:outline-[#0067c8]">
                {/* Oltin hoshiya */}
                <span className="absolute inset-0 bg-[#d3ad59] [clip-path:url(#about-arch)]" />
                <span className="absolute inset-[3px] overflow-hidden bg-[#0067c8] [clip-path:url(#about-arch)]">
                  <img src={image} alt="" loading="lazy" className="h-full w-full object-cover duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#12365c]/90 via-[#12365c]/20 to-transparent" />
                </span>
                <span className="titleFont absolute inset-x-4 bottom-6 flex items-center justify-center gap-2 text-lg font-semibold text-white">
                  {label}
                  <ArrowRight size={18} className="text-[#f0d58a] duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About