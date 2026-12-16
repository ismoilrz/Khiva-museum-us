import { CalendarFold, ChevronRight, Eye } from "lucide-react"
import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import Loading from "../../components/loader/loading"

const formatDate = (dateString) => {
  if (!dateString) return ""
  const date = new Date(dateString)
  if (isNaN(date)) return ""
  const day = String(date.getDate()).padStart(2, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  return `${day}.${month}.${date.getFullYear()}`
}

const HomeNews = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { t, i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/news")
        setData(res.data.data || res.data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError(t("home_news.error"))
        }
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const featured = data[0]
  const list = data.slice(1, 4)

  return (
    <section className="pb-30">
      <div className="container">
        {/* Sarlavha */}
        <div className="flex w-full items-end justify-between gap-4 pb-10 max-sm:pb-7">
          <div>
            <span className="textFont text-xs uppercase tracking-[0.35em] text-[#b8913c]">{t("home_news.museum_label")}</span>
            <h2 className="titleFont mt-2 text-5xl font-semibold text-[#2b4d78] max-md:text-4xl max-sm:text-3xl">
              {t("home_news.title")}
            </h2>
            <span className="mt-3 flex items-center gap-3 text-[#d3ad59]">
              <span className="h-px w-16 bg-[#d3ad59]" />
              <span className="text-sm">❖</span>
              <span className="h-px w-8 bg-[#d3ad59]/50" />
            </span>
          </div>

          <Link
            to="/news"
            className="textFont group flex shrink-0 items-center gap-2 rounded-full bg-[#d3ad59] px-5 py-2.5 text-base text-white duration-200 hover:bg-[#2b4d78] max-sm:px-4 max-sm:py-2 max-sm:text-sm"
          >
            {t("home_news.all")}
            <ChevronRight size={18} className="duration-200" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-10">
            <Loading />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center">
            <p className="rounded-xl border border-[#d3ad59]/40 bg-[#d3ad59]/10 px-6 py-4 text-[#1f3a5c]">{error}</p>
          </div>
        ) : !featured ? (
          <p className="py-10 text-center text-[#2b4d78]/60">{t("home_news.empty")}</p>
        ) : (
          <div className="grid grid-cols-5 gap-8 max-lg:grid-cols-1 max-lg:gap-6">
            <Link
              to={`/news/${featured.slug}`}
              className="group relative col-span-3 block min-h-[540px] overflow-hidden rounded-3xl shadow-[0_24px_50px_-24px_rgba(31,58,92,0.7)] max-lg:col-span-1 max-sm:min-h-[460px]"
            >
              {featured.images?.[0]?.url ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={featured.images[0].url}
                  alt={featured.title?.[currentLang] || ""}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#2b4d78] text-6xl text-[#d3ad59]">
                  ❖
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#1f3a5c] via-[#1f3a5c]/55 to-transparent" />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <span className="titleFont flex items-center gap-1.5 rounded-full bg-[#d3ad59] px-3.5 py-1.5 text-sm font-semibold text-white shadow-[2px_2px_10px_#0006]">
                  <CalendarFold size={15} /> {formatDate(featured.createdAt)}
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                  <Eye size={16} className="text-[#d3ad59]" /> {featured.views ?? 0}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-8 max-sm:p-5">
                <h3 className="titleFont line-clamp-3 text-[34px] font-semibold leading-tight text-white duration-200 max-md:text-[28px] max-sm:text-2xl">
                  {featured.title?.[currentLang]}
                </h3>

                <div className="my-4 h-px w-16 bg-[#d3ad59] transition-all duration-300 group-hover:w-32" />

                <div
                  className="textFont line-clamp-3 max-w-[92%] text-base leading-relaxed text-white/80 [&_p]:m-0"
                  dangerouslySetInnerHTML={{ __html: featured.description?.[currentLang] }}
                />

                <span className="textFont mt-5 inline-flex items-center gap-2 border-b border-[#d3ad59] pb-0.5 text-base text-[#e6cd94] duration-200 group-hover:gap-3">
                  {t("home_news.details")} <ChevronRight size={18} />
                </span>
              </div>
            </Link>

            <div className="col-span-2 flex flex-col gap-5 max-lg:col-span-1">
              {list.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  className="group flex flex-1 gap-4 rounded-2xl border border-[#1f3a5c]/10 bg-white p-3.5 shadow-[0_6px_22px_-12px_rgba(31,58,92,0.35)] transition-all duration-300 hover:border-[#d3ad59]/60 hover:shadow-[0_18px_36px_-16px_rgba(31,58,92,0.45)]"
                >
                  <div className="relative h-full min-h-[150px] w-[34%] shrink-0 overflow-hidden rounded-[999px_999px_14px_14px] transition-[border-radius] duration-300 group-hover:rounded-[12px] max-sm:w-[32%]">
                    {item.images?.[0]?.url ? (
                      <img
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        src={item.images[0].url}
                        alt=""
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#2b4d78]/10 text-2xl text-[#d3ad59]">
                        ❖
                      </div>
                    )}
                    <div className="absolute inset-0 bg-transparent transition-colors duration-300 group-hover:bg-[#1f3a5c]/25" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                    <div>
                      <span className="titleFont flex items-center gap-1.5 text-sm font-semibold text-[#b8913c]">
                        <CalendarFold size={15} /> {formatDate(item.createdAt)}
                      </span>
                      <h4 className="titleFont mt-1.5 line-clamp-2 text-lg font-semibold leading-snug text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                        {item.title?.[currentLang]}
                      </h4>
                      <div
                        className="textFont mt-2 line-clamp-2 text-sm leading-relaxed text-black/65 [&_p]:m-0"
                        dangerouslySetInnerHTML={{ __html: item.description?.[currentLang] }}
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#1f3a5c]/10 pt-2.5">
                      <span className="flex items-center gap-1.5 text-sm text-[#2b4d78]/70">
                        <Eye size={15} className="text-[#d3ad59]" /> {item.views ?? 0}
                      </span>
                      <span className="textFont flex items-center gap-1 text-sm font-medium text-[#2b4d78] duration-200 group-hover:gap-2 group-hover:text-[#b8913c]">
                        {t("home_news.details")} <ChevronRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default HomeNews
