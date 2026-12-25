import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import Api from "../../api/api.service"
import SectionHeader from "./sectionHeader"
// import SectionHeader from "./SectionHeader"

const HomeCollection = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/collection")
        setData(res.data.data || res.data)
      } catch {
        setFailed(true)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const items = data.slice(0, 4)

  return (
    <section className="bg-white py-24 max-sm:py-14">
      <div className="container">
        <SectionHeader title={t("home_collection.title")} description={t("home_collection.description")} />

        {failed ? (
          <p className="textFont text-[#0f2440]/60">{t("home_collection.error")}</p>
        ) : (
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            {loading
              ? [0, 1, 2, 3].map((i) => <div key={i} className="h-[400px] animate-pulse rounded-3xl bg-[#eef0f5] max-sm:h-[340px]" />)
              : items.map((item, i) => (
                  <Link
                    key={item.slug}
                    to={`/collection/${item.slug}`}
                    className={`group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-3xl bg-[#0f2440] p-9 text-white max-sm:h-[340px] max-sm:p-6 ${items.length % 2 && i === items.length - 1 ? "md:col-span-2" : ""}`}
                  >
                    <img className="absolute inset-0 h-full w-full object-cover duration-700 group-hover:scale-105" src={item.images?.[0]?.url} alt="" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a30]/95 via-[#0b1a30]/45 to-transparent" />
                    <div className="relative max-w-md">
                      <h3 className="titleFont line-clamp-2 text-3xl font-bold max-sm:text-2xl">{item.title?.[lang]}</h3>
                      <div className="textFont mt-3 line-clamp-2 text-[15px] leading-7 text-white/80" dangerouslySetInnerHTML={{ __html: item.description?.[lang] || "" }} />
                      <span className="textFont mt-5 inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold duration-300 group-hover:bg-white group-hover:text-[#0f2440]">
                        {t("home_collection.details")}
                        <ArrowRight size={16} />
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-[300%] group-hover:transition-transform group-hover:duration-1000 motion-reduce:hidden"
                    />
                  </Link>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HomeCollection