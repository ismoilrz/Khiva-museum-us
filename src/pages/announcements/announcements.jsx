import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"
import { useTranslation } from "react-i18next"
import { ArrowRight, Megaphone } from "lucide-react"
import { Link } from "react-router-dom"

const DateBadge = ({ dateString }) => {
  const { t } = useTranslation()
  const months = t("announcements_page.months", { returnObjects: true })
  if (!dateString) return null
  const d = new Date(dateString)
  if (isNaN(d)) return null
  return (
    <div className="absolute left-4 top-4 z-10 flex w-14 flex-col items-center overflow-hidden rounded-lg bg-white text-center shadow-lg">
      <span className="w-full bg-[#d3ad59] py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1f3a5c]">
        {months[d.getMonth()]}
      </span>
      <span className="titleFont text-2xl font-semibold leading-tight text-[#1f3a5c]">
        {String(d.getDate()).padStart(2, "0")}
      </span>
      <span className="pb-1 text-[11px] text-[#1f3a5c]/60">{d.getFullYear()}</span>
    </div>
  )
}

const Announcements = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { t, i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/announcement")
        setData(res.data.data || res.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : t("announcements_page.error"))
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const [featured, ...rest] = data

  return (
    <div className="bg-white">
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img
          className="h-full w-full scale-105 object-cover blur-[3px]"
          src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"
          alt=""
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("announcements_page.banner.eyebrow")}</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">{t("announcements_page.banner.title")}</h1>
          <span className="mt-4 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
        </div>
      </div>

      <div className="container py-16 max-sm:py-10">
        {loading ? (
          <Loading />
        ) : error ? (
          <p className="py-20 text-center text-[#1f3a5c]">{error}</p>
        ) : data.length === 0 ? (
          <p className="py-20 text-center text-[#1f3a5c]/60">{t("announcements_page.empty")}</p>
        ) : (
          <div className="flex flex-col gap-10">
            <Link to={`/announcements/${featured.slug}`} className="block">
              <article className="group relative grid grid-cols-[340px_1fr] overflow-hidden rounded-xl border border-[#1f3a5c]/10 bg-white shadow-[0_4px_20px_-10px_rgba(31,58,92,0.3)] duration-300 hover:shadow-[0_15px_35px_-12px_rgba(31,58,92,0.4)] max-md:grid-cols-1">
                <span className="absolute left-0 top-0 z-20 h-full w-1 origin-top scale-y-0 bg-[#d3ad59] duration-300 group-hover:scale-y-100" />

                <div className="relative min-h-[240px] overflow-hidden bg-[#1f3a5c]/5 max-md:h-[240px]">
                  {featured.images?.[0]?.url ? (
                    <img
                      className="absolute inset-0 h-full w-full object-cover duration-500 group-hover:scale-110"
                      src={featured.images[0].url}
                      alt=""
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-3xl text-[#d3ad59]">❖</div>
                  )}
                  <DateBadge dateString={featured.createdAt} />
                </div>

                <div className="flex flex-col justify-between gap-3 p-6 max-sm:p-5">
                  <div>
                    <span className="mb-3 flex w-fit items-center gap-2 rounded-full bg-[#d3ad59] px-3 py-1 text-xs font-semibold text-[#1f3a5c]">
                      <Megaphone size={14} /> {t("announcements_page.new_badge")}
                    </span>
                    <h2 className="titleFont line-clamp-2 text-2xl font-medium leading-snug text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                      {featured.title?.[currentLang]}
                    </h2>
                    <span className="my-3 block h-px w-10 bg-[#d3ad59] duration-300 group-hover:w-20" />
                    {featured.description?.[currentLang] && (
                      <div
                        className="line-clamp-5 text-sm text-[#1f3a5c]/65 [&_p]:m-0"
                        dangerouslySetInnerHTML={{ __html: featured.description[currentLang] }}
                      />
                    )}
                  </div>
                  <span className="textFont flex w-fit items-center text-[#000] duration-200 group-hover:text-[#d3ad59]">
                    {t("announcements_page.details")} <ArrowRight className="duration-200 group-hover:ml-2" size={18} />
                  </span>
                </div>
              </article>
            </Link>

            {rest.length > 0 && (
              <>
                <div className="flex items-center gap-4">
                  <h3 className="titleFont text-2xl font-semibold text-[#1f3a5c]">{t("announcements_page.other_announcements")}</h3>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#d3ad59] to-transparent" />
                </div>

                <div className="grid grid-cols-3 gap-7 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-6">
                  {rest.map((item) => (
                    <Link
                      key={item.id || item._id}
                      to={`/announcements/${item.slug}`}
                      className="flex h-full"
                    >
                      <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#1f3a5c]/10 bg-white shadow-[0_6px_24px_-12px_rgba(31,58,92,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d3ad59]/60 hover:shadow-[0_20px_40px_-14px_rgba(31,58,92,0.45)]">
                        <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-[#1f3a5c]/5">
                          {item.images?.[0]?.url ? (
                            <img
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              src={item.images[0].url}
                              alt=""
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-4xl text-[#d3ad59]">❖</div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1f3a5c]/45 via-transparent to-transparent" />
                          <DateBadge dateString={item.createdAt} />
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="titleFont line-clamp-2 min-h-[3.25rem] text-lg font-semibold leading-snug text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                            {item.title?.[currentLang]}
                          </h4>

                          <span className="my-3 block h-px w-10 shrink-0 bg-[#d3ad59] duration-300 group-hover:w-20" />

                          {item.description?.[currentLang] ? (
                            <div
                              className="line-clamp-3 min-h-[4.25rem] text-sm leading-relaxed text-[#1f3a5c]/65 [&_p]:m-0"
                              dangerouslySetInnerHTML={{ __html: item.description[currentLang] }}
                            />
                          ) : (
                            <div className="min-h-[4.25rem]" />
                          )}

                          <div className="mt-auto flex items-center justify-between border-t border-[#1f3a5c]/10 pt-4">
                            <span className="textFont text-sm font-medium text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                              {t("announcements_page.details")}
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b4d78] text-white duration-300 group-hover:translate-x-1 group-hover:bg-[#d3ad59]">
                              <ArrowRight size={16} />
                            </span>
                          </div>
                        </div>

                        <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#d3ad59] duration-500 group-hover:scale-x-100" />
                      </article>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Announcements
