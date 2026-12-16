import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { ArrowRight, Target, Gem, ScrollText } from "lucide-react"
import HomeIntro from "../home/homeIntro"

/* Bo'lim sarlavhasi */
const SectionTitle = ({ eyebrow, title }) => (
  <div className="mb-12 text-center max-sm:mb-8">
    <span className="textFont text-xs uppercase tracking-[0.35em] text-[#b8913c]">{eyebrow}</span>
    <h2 className="titleFont mt-2 text-4xl font-semibold text-[#2b4d78] max-sm:text-3xl">{title}</h2>
    <span className="mt-4 flex items-center justify-center gap-3 text-[#d3ad59]">
      <span className="h-px w-16 bg-[#d3ad59]" />
      <span className="text-sm">❖</span>
      <span className="h-px w-16 bg-[#d3ad59]" />
    </span>
  </div>
)

/* Xira naqsh (fon uchun) */
const Pattern = ({ id, className }) => (
  <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
    <defs>
      <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="20" y="20" width="32" height="32" />
          <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
          <circle cx="36" cy="36" r="4" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
)

const About = () => {
  const { t } = useTranslation()

  const HISTORY = [
    {
      year: t("about_page.history.items.item_1.year"),
      title: t("about_page.history.items.item_1.title"),
      text: t("about_page.history.items.item_1.text"),
    },
    {
      year: t("about_page.history.items.item_2.year"),
      title: t("about_page.history.items.item_2.title"),
      text: t("about_page.history.items.item_2.text"),
    },
    {
      year: t("about_page.history.items.item_3.year"),
      title: t("about_page.history.items.item_3.title"),
      text: t("about_page.history.items.item_3.text"),
    },
    {
      year: t("about_page.history.items.item_4.year"),
      title: t("about_page.history.items.item_4.title"),
      text: t("about_page.history.items.item_4.text"),
    },
    {
      year: t("about_page.history.items.item_5.year"),
      title: t("about_page.history.items.item_5.title"),
      text: t("about_page.history.items.item_5.text"),
    },
    {
      year: t("about_page.history.items.item_6.year"),
      title: t("about_page.history.items.item_6.title"),
      text: t("about_page.history.items.item_6.text"),
    },
    {
      year: t("about_page.history.items.item_7.year"),
      title: t("about_page.history.items.item_7.title"),
      text: t("about_page.history.items.item_7.text"),
    },
  ]

  const VALUES = [
    {
      icon: Target,
      title: t("about_page.values.items.mission.title"),
      text: t("about_page.values.items.mission.text"),
    },
    {
      icon: Gem,
      title: t("about_page.values.items.values.title"),
      text: t("about_page.values.items.values.text"),
    },
    {
      icon: ScrollText,
      title: t("about_page.values.items.goal.title"),
      text: t("about_page.values.items.goal.text"),
    },
  ]

  return (
    <section>
      {/* Banner */}
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>{t("about_page.banner.eyebrow")}</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>{t("about_page.banner.title")}</h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
      </div>

      <HomeIntro />

      {/* 1. Tarix (vaqt chizig'i) */}
      <div className="relative bg-white py-20 max-sm:py-14">
        <Pattern id="about-history-pattern" className="text-[#1f3a5c] opacity-[0.05]" />
        <div className="container relative">
          <SectionTitle eyebrow={t("about_page.history.eyebrow")} title={t("about_page.history.title")} />

          <div className="relative mx-auto max-w-4xl">
            {/* Markaziy chiziq */}
            <span className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#d3ad59] via-[#d3ad59]/50 to-transparent max-md:left-5" />

            <div className="flex flex-col gap-10 max-sm:gap-8">
              {HISTORY.map((h, i) => {
                const left = i % 2 === 0
                return (
                  <div
                    key={h.year}
                    className={`relative flex items-center max-md:pl-14 ${
                      left ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {/* Nuqta */}
                    <span className="absolute left-1/2 top-1/2 z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#d3ad59] bg-white max-md:left-5">
                      <span className="h-2 w-2 rounded-full bg-[#d3ad59]" />
                    </span>

                    <article
                      className={`group w-[46%] rounded-2xl border border-[#d3ad59]/40 bg-white p-6 shadow-[0_14px_34px_-20px_rgba(31,58,92,0.5)] duration-300 hover:-translate-y-1 hover:border-[#d3ad59] max-md:w-full max-sm:p-5 ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      <span className="titleFont inline-block rounded-full bg-[#d3ad59] px-4 py-1 text-sm font-semibold text-white">
                        {h.year}
                      </span>
                      <h3 className="titleFont mt-3 text-xl font-semibold text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                        {h.title}
                      </h3>
                      <p className="textFont mt-2 text-[15px] leading-relaxed text-[#1f3a5c]/70">{h.text}</p>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Missiya va qadriyatlar */}
      <div className="relative bg-[#f8f3e8] py-20 max-sm:py-14">
        <div className="container relative">
          <SectionTitle eyebrow={t("about_page.values.eyebrow")} title={t("about_page.values.title")} />

          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
            {VALUES.map((v) => {
              const Icon = v.icon
              return (
                <article
                  key={v.title}
                  className="group relative overflow-hidden rounded-2xl border border-[#d3ad59]/40 bg-white p-8 text-center shadow-[0_14px_34px_-20px_rgba(31,58,92,0.5)] duration-300 hover:-translate-y-1.5 hover:border-[#d3ad59] max-sm:p-6"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-t-full rounded-b-xl bg-[linear-gradient(160deg,#2b4d78,#1f3a5c)] text-[#d3ad59] duration-300 group-hover:rounded-xl">
                    <Icon size={28} />
                  </span>
                  <h3 className="titleFont mt-5 text-2xl font-semibold text-[#2b4d78]">{v.title}</h3>
                  <span className="mx-auto my-3 block h-px w-10 bg-[#d3ad59] duration-300 group-hover:w-20" />
                  <p className="textFont text-[15px] leading-relaxed text-[#1f3a5c]/70">{v.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] py-20 max-sm:py-14">
        <Pattern id="about-cta-pattern" className="text-[#d3ad59] opacity-[0.1]" />
        <span className="pointer-events-none absolute -bottom-20 -right-10 select-none text-[300px] leading-none text-[#d3ad59]/10">
          ❖
        </span>

        <div className="container relative text-center">
          <span className="textFont text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("about_page.cta.eyebrow")}</span>
          <h2 className="titleFont mx-auto mt-3 max-w-2xl text-4xl font-semibold leading-snug text-white max-sm:text-3xl">
            {t("about_page.cta.title")}
          </h2>
          <span className="mt-5 flex items-center justify-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
          <p className="textFont mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75">
            {t("about_page.cta.description")}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="titleFont group inline-flex items-center gap-2 rounded-full bg-[#d3ad59] px-7 py-3 text-base font-semibold text-[#1f3a5c] duration-200 hover:bg-white"
            >
              {t("about_page.cta.contact")}
              <ArrowRight size={18} className="duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/collection"
              className="titleFont group inline-flex items-center gap-2 rounded-full border border-[#d3ad59]/60 px-7 py-3 text-base font-semibold text-white duration-200 hover:border-[#d3ad59] hover:bg-white/10"
            >
              {t("about_page.cta.view_collection")}
              <ArrowRight size={18} className="duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
