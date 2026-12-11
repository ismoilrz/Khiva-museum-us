import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import { CalendarFold } from "lucide-react"
import Loading from "../../components/loader/loading"

const formatDateDDMMYYYY = (dateString) => {
  if (!dateString) return ""
  const [year, month, day] = String(dateString).slice(0, 10).split("-")
  if (!year || !month || !day) return dateString
  return `${day}.${month}.${year}`
}

const Photo = ({ url, name }) => {
  const [failed, setFailed] = useState(false)
  const showImage = url && !failed

  return showImage ? (
    <img
      className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
      src={url}
      alt={name || "Xodim"}
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="titleFont absolute inset-0 flex items-center justify-center bg-[linear-gradient(160deg,#eef2f7,#d9e1ec)] text-8xl font-bold uppercase text-[#2b4d78]/70">
      {name?.[0] || "?"}
    </div>
  )
}

const Employes = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/employees")
        setData(res.data.data || res.data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError("Xatolik")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <section>
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img
          className="h-full w-full scale-105 object-cover blur-[3px]"
          src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"
          alt=""
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">Xiva muzeyi</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">
            Xodimlar
          </h1>
          <span className="mt-4 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
        </div>
      </div>

      <div className="relative bg-[#fff]">
        <div className="container relative py-20 max-sm:py-14">
          {loading ? (
            <div className="flex items-center justify-center">
              <Loading />
            </div>
          ) : error ? (
            <p className="text-center text-lg text-red-500">{error}</p>
          ) : data.length === 0 ? (
            <p className="textFont text-center text-lg text-[#2b4d78]">Xodimlar topilmadi</p>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-sm:mx-auto max-sm:max-w-[320px] max-sm:grid-cols-1">
                {data.map((item) => (
                  <article
                    key={item.id}
                    className="group relative flex aspect-[3/4.3] flex-col overflow-hidden rounded-2xl border border-[#d3ad59]/50 bg-[#eef2f7] shadow-[0_14px_34px_-16px_rgba(31,58,92,0.65)] transition duration-300 hover:border-[#d3ad59] hover:shadow-[0_26px_46px_-18px_rgba(31,58,92,0.7)]"
                  >
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                      <Photo url={item.images?.[0]?.url} name={item.fullName} />
                    </div>

                    <div className="relative z-10 shrink-0 bg-[#2b4d78]">
                      <svg
                        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] block h-12 w-full text-[#2b4d78]"
                        viewBox="0 0 300 48"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path d="M0 0 H182 C214 0 206 36 244 36 H300 V48 H0 Z" fill="currentColor" />
                      </svg>

                      <div className="px-5 pb-3.5 pt-1">
                        <h4 className="titleFont relative -mt-9 max-w-[70%] text-[22px] max-xl:text-lg max-lg:text-[24px] max-sm:text-lg font-semibold leading-[1.15] text-white">
                          {item.fullName}
                        </h4>

                        <div className="my-2.5 flex items-center gap-2 text-[#d3ad59]">
                          <span className="h-px flex-1 bg-[#d3ad59]/60" />
                          <span className="text-[10px]">❖</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div
                            className="textFont min-w-0 flex-1 text-[13px] max-xl:text-[10px] max-lg:text-[16px] max-sm:text-[14px] font-medium leading-snug text-[#e6cd94] [&>p]:m-0"
                            dangerouslySetInnerHTML={{ __html: item.position?.[currentLang] || "" }}
                          />

                          {item.birthDate && (
                            <>
                              <span className="h-6 w-px shrink-0 bg-white/25" />
                              <span className="titleFont flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-white/90">
                                <CalendarFold size={14} stroke="#d3ad59" strokeWidth={2.5} />
                                {formatDateDDMMYYYY(item.birthDate)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Employes