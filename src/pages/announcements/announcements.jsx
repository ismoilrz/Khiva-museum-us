import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"
import { useTranslation } from "react-i18next"
import { ArrowRight, Megaphone } from "lucide-react"
import { Link } from "react-router-dom"

const months = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"]

const DateBadge = ({ dateString }) => {
  if (!dateString) return null
  const d = new Date(dateString)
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

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/announcement")
        setData(res.data.data || res.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Xatolik")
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
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">Xiva muzeyi</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">E'lonlar</h1>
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
          <p className="py-20 text-center text-[#1f3a5c]/60">Hozircha e'lonlar yo'q</p>
        ) : (
          <div className="flex flex-col gap-8">
            <Link to={`/announcements/${featured.slug}`}>
              <article className="group grid grid-cols-[1.2fr_1fr] overflow-hidden rounded-2xl border border-[#1f3a5c]/10 bg-white shadow-[0_10px_40px_-15px_rgba(31,58,92,0.35)] max-md:grid-cols-1">
              <div className="relative h-[340px] overflow-hidden bg-[#1f3a5c]/5 max-md:h-[240px]">
                {featured.images?.[0]?.url && (
                  <img
                    className="h-full w-full object-cover duration-500 group-hover:scale-105"
                    src={featured.images[0].url}
                    alt=""
                  />
                )}
                <DateBadge dateString={featured.createdAt} />
              </div>
              <div className="flex flex-col justify-center gap-4 bg-gradient-to-br from-[#1f3a5c] to-[#00356b] p-10 text-white max-sm:p-6">
                <span className="flex w-fit items-center gap-2 rounded-full bg-[#d3ad59] px-3 py-1 text-xs font-semibold text-[#1f3a5c]">
                  <Megaphone size={14} /> Yangi e'lon
                </span>
                <h2 className="titleFont line-clamp-3 text-3xl font-semibold leading-snug max-sm:text-2xl">
                  {featured.title?.[currentLang]}
                </h2>
                {featured.description?.[currentLang] && (
                  <div
                    className="line-clamp-3 text-sm leading-relaxed text-white/70 [&_p]:m-0"
                    dangerouslySetInnerHTML={{ __html: featured.description[currentLang] }}
                  />
                )}
                <button className="textFont mt-2 flex w-fit items-center gap-2 border-b border-[#d3ad59] pb-1 text-[#d3ad59] duration-200 hover:gap-3">
                  Batafsil <ArrowRight size={18} />
                </button>
              </div>
            </article>
            </Link>

            {rest.length > 0 && (
              <>
                <div className="flex items-center gap-4">
                  <h3 className="titleFont text-2xl font-semibold text-[#1f3a5c]">Boshqa e'lonlar</h3>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#d3ad59] to-transparent" />
                </div>

                <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
                  {rest.map((item) => (
                    <Link to={`/announcements/${item.slug}`}>
                      <article
                      key={item.id || item._id}
                      className="group relative grid grid-cols-[220px_1fr] overflow-hidden rounded-xl border border-[#1f3a5c]/10 bg-white shadow-[0_4px_20px_-10px_rgba(31,58,92,0.3)] duration-300 hover:shadow-[0_15px_35px_-12px_rgba(31,58,92,0.4)] max-sm:grid-cols-1"
                    >
                      <span className="absolute left-0 top-0 z-20 h-full w-1 origin-top scale-y-0 bg-[#d3ad59] duration-300 group-hover:scale-y-100" />

                      <div className="relative h-full min-h-[190px] overflow-hidden bg-[#1f3a5c]/5 max-sm:h-[200px]">
                        {item.images?.[0]?.url ? (
                          <img
                            className="h-full w-full object-cover duration-500 group-hover:scale-110"
                            src={item.images[0].url}
                            alt=""
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-3xl text-[#d3ad59]">❖</div>
                        )}
                        <DateBadge dateString={item.createdAt} />
                      </div>

                      <div className="flex flex-col justify-between gap-3 p-5">
                        <div>
                          <h4 className="titleFont line-clamp-2 text-xl font-medium leading-snug text-[#2b4d78] duration-200 group-hover:text-[#b8913c]">
                            {item.title?.[currentLang]}
                          </h4>
                          <span className="my-3 block h-px w-10 bg-[#d3ad59] duration-300 group-hover:w-20" />
                          {item.description?.[currentLang] && (
                            <div
                              className="line-clamp-10 text-sm text-[#1f3a5c]/65 [&_p]:m-0"
                              dangerouslySetInnerHTML={{ __html: item.description[currentLang] }}
                            />
                          )}
                        </div>
                        <button className="textFont flex w-fit items-center text-[#000] duration-200 group-hover:text-[#d3ad59]">
                          Batafsil <ArrowRight className="duration-200 group-hover:ml-2" size={18} />
                        </button>
                      </div>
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