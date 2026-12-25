import { ArrowRight, CalendarDays, Eye, Megaphone, Newspaper } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"

// path: sayt ichidagi sahifa manzili. Router'ingizdagiga moslang.
const TABS = [
  { key: "news", endpoint: "/news", path: "/news", Icon: Newspaper, label: "Yangiliklar" },
  { key: "announcements", endpoint: "/announcement", path: "/announcement", Icon: Megaphone, label: "E'lonlar" },
]

const formatDate = (value) => {
  const date = new Date(value || "")
  if (isNaN(date)) return ""
  const pad = (n) => String(n).padStart(2, "0")
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`
}

const itemId = (item) => item.id || item._id || item.slug

const useList = (endpoint) => {
  const [state, setState] = useState({ items: [], loading: true, failed: false })

  const load = useCallback(async () => {
    setState({ items: [], loading: true, failed: false })
    try {
      const res = await Api.get(endpoint)
      const list = res.data.data || res.data
      setState({ items: Array.isArray(list) ? list.slice(0, 4) : [], loading: false, failed: false })
    } catch {
      setState({ items: [], loading: false, failed: true })
    }
  }, [endpoint])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, reload: load }
}

const Meta = ({ item, light }) => (
  <span className={`textFont flex items-center gap-4 text-[13px] font-medium ${light ? "text-white/85" : "text-[#2f5688]/70"}`}>
    {formatDate(item.createdAt) && (
      <span className="flex items-center gap-1.5">
        <CalendarDays size={14} className={light ? "text-[#f0d58a]" : "text-[#b8913c]"} /> {formatDate(item.createdAt)}
      </span>
    )}
    <span className="flex items-center gap-1.5">
      <Eye size={14} className={light ? "text-[#f0d58a]" : "text-[#b8913c]"} /> {item.views ?? 0}
    </span>
  </span>
)

// Katta ko'rinish: barcha ma'lumot rasm ichida
const Preview = ({ item, path, lang, t, className, compact }) => {
  const src = item.images?.[0]?.url
  return (
    <article className={`hn-in relative flex flex-col justify-end overflow-hidden bg-[#2f5688] ${className}`}>
      {src && <img className="absolute inset-0 h-full w-full object-cover" src={src} alt="" />}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1f3f6b]/95 via-[#1f3f6b]/55 via-45% to-transparent to-75%" />

      <div className="relative p-9 text-white max-sm:p-5">
        {!compact && <Meta item={item} light />}
        {!compact && <h3 className="titleFont mt-3 line-clamp-2 text-3xl font-bold leading-tight max-sm:text-xl">{item.title?.[lang]}</h3>}
        <div
          className="textFont mt-3 line-clamp-2 max-w-xl text-base leading-7 text-white/85 max-sm:text-sm max-sm:leading-6 [&_*]:!text-inherit [&_p]:m-0"
          dangerouslySetInnerHTML={{ __html: item.description?.[lang] || "" }}
        />
        <Link
          to={`${path}/${item.slug || itemId(item)}`}
          className="titleFont group mt-5 inline-flex items-center gap-2 rounded-full bg-[#d3ad59] px-6 py-3 text-sm font-semibold text-[#2f5688] duration-300 hover:bg-white max-sm:px-5 max-sm:py-2.5"
        >
          {t("home_news.details")}
          <ArrowRight size={16} className="duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

const HomeNews = () => {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language || "uz"
  const [tab, setTab] = useState("news")
  const [selected, setSelected] = useState(null)

  const lists = {
    news: useList(TABS[0].endpoint),
    announcements: useList(TABS[1].endpoint),
  }
  const current = TABS.find((x) => x.key === tab)
  const { items, loading, failed, reload } = lists[tab]
  const active = items.find((x) => itemId(x) === selected) || items[0]

  const changeTab = (key) => {
    setTab(key)
    setSelected(null)
  }

  return (
    <section className="bg-white py-24 max-sm:py-14">
      <div className="container">
        <div className="mb-10 flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start">
          <div>
            <p className="titleFont mb-4 text-xs uppercase tracking-[0.4em] text-[#9a772b]">{t("home_news.museum_label")}</p>
            <h2 className="titleFont text-[44px] font-bold leading-tight text-[#2f5688] max-sm:text-3xl">
              {t("home_news.title", "Yangiliklar va e'lonlar")}
            </h2>
          </div>

          <div role="tablist" className="flex gap-1 rounded-full bg-[#f1f3f8] p-1.5 max-sm:w-full">
            {TABS.map(({ key, Icon, label }) => {
              const isActive = tab === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => changeTab(key)}
                  className={`textFont flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold duration-300 max-sm:flex-1 max-sm:px-3 ${
                    isActive ? "bg-[#0067c8] text-white" : "text-[#2f5688]/80 hover:bg-white hover:text-[#2f5688]"
                  }`}
                >
                  <Icon size={17} />
                  {t(`home_news.tabs.${key}`, label)}
                </button>
              )
            })}
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-[480px] items-center justify-center">
            <Loading />
          </div>
        ) : failed || !active ? (
          <div className="textFont flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-3xl bg-[#f5f6fa] text-center text-[#2f5688]/80">
            <p>{failed ? t("home_news.error") : t("home_news.empty")}</p>
            {failed && (
              <button type="button" onClick={reload} className="cursor-pointer rounded-full bg-[#2f5688] px-5 py-2.5 text-sm font-semibold text-white">
                {t("home_news.retry", "Qayta urinish")}
              </button>
            )}
          </div>
        ) : (
          <div role="tabpanel" className="grid grid-cols-12 gap-10 max-lg:grid-cols-1">
            <ul className="col-span-5 flex flex-col gap-2 max-lg:col-span-1">
              {items.map((item, i) => {
                const isActive = item === active
                return (
                  <li
                    key={itemId(item)}
                    className={`rounded-2xl border-l-4 duration-300 ${
                      isActive
                        ? "border-[#d3ad59] bg-[#d3ad59]/10"
                        : "border-[#2f5688]/15 bg-[#f5f6fa] hover:border-[#2f5688]/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(itemId(item))}
                      aria-pressed={isActive}
                      className="flex w-full cursor-pointer items-start gap-5 p-5 text-left max-sm:gap-3 max-sm:p-4"
                    >
                      {/* <span
                        className={`titleFont flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold duration-300 ${
                          isActive ? "bg-[#2f5688] text-white" : "bg-white text-[#2f5688]"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span> */}
                      <span className="min-w-0 flex-1">
                        <span
                          className={`titleFont line-clamp-2 text-lg font-bold leading-snug max-sm:text-base ${
                            isActive ? "text-[#2f5688]" : "text-[#2f5688]/80"
                          }`}
                        >
                          {item.title?.[lang]}
                        </span>
                        <span className="mt-2 block">
                          <Meta item={item} />
                        </span>
                      </span>
                    </button>

                    {isActive && (
                      <div className="px-3 pb-3 lg:hidden">
                        <Preview item={item} path={current.path} lang={lang} t={t} className="min-h-[300px] rounded-xl" compact />
                      </div>
                    )}
                  </li>
                )
              })}
              <li className="mt-3 pl-5">
                <Link to={current.path} className="textFont group inline-flex items-center gap-2 text-sm font-semibold text-[#2f5688] hover:text-[#9a772b]">
                  {t("home_news.all")}
                  <ArrowRight size={16} className="duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            </ul>

            <Preview
              key={`${tab}-${itemId(active)}`}
              item={active}
              path={current.path}
              lang={lang}
              t={t}
              className="col-span-7 min-h-[480px] rounded-3xl max-lg:hidden"
            />
          </div>
        )}
      </div>

      <style>{`
        @keyframes hn-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .hn-in { animation: hn-in .45s ease-out; }
        @media (prefers-reduced-motion: reduce) { .hn-in { animation: none; } }
      `}</style>
    </section>
  )
}

export default HomeNews