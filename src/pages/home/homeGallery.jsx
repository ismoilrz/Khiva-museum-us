import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { Eye } from "lucide-react"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Api from "../../api/api.service"
import SectionHeader from "./sectionHeader"
// import SectionHeader from "./SectionHeader"

const ROW = "flex h-[460px] gap-3 max-md:h-[360px] max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto"
const SLIDE = "min-w-0 flex-1 rounded-2xl max-md:w-[72%] max-md:flex-none max-md:snap-center"

const HomeGallery = () => {
  const { t } = useTranslation()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [index, setIndex] = useState(-1)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/gallery")
        setData(res.data.data || res.data)
      } catch {
        setFailed(true)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const items = data.slice(0, 6)

  return (
    <section className="bg-[#f5f6fa] py-24 max-sm:py-16">
      <div className="container">
        <SectionHeader
          label={t("home_gallery.museum_label")}
          title={t("home_gallery.title")}
          to="/galery"
          linkText={t("home_gallery.details")}
        />

        {failed ? (
          <p className="textFont text-[#0f2440]/60">{t("home_gallery.error")}</p>
        ) : (
          <div className={ROW}>
            {loading
              ? Array.from({ length: 6 }, (_, i) => <div key={i} className={`animate-pulse bg-[#e6e9f0] ${SLIDE}`} />)
              : items.map((item, i) => (
                  <button
                    type="button"
                    key={item.id || item._id || i}
                    onClick={() => setIndex(i)}
                    aria-label={`${t("home_gallery.title")} ${i + 1}`}
                    className={`group relative cursor-pointer overflow-hidden transition-[flex-grow] duration-500 ease-out md:hover:grow-[4] md:focus-visible:grow-[4] motion-reduce:transition-none ${SLIDE}`}
                  >
                    <img className="absolute inset-0 h-full w-full object-cover" src={item.url} alt="" loading="lazy" />
                    <span className="absolute inset-0 flex items-end justify-end pr-6 bg-[#0067c8]/20 pb-5 duration-300 group-hover:bg-[#0f2440]/0 group-focus-visible:bg-[#0f2440]/0">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white opacity-0 duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Eye size={18} stroke="#d3ad59" />
                      </span>
                    </span>
                  </button>
                ))}
          </div>
        )}
      </div>

      <Lightbox open={index >= 0} close={() => setIndex(-1)} index={index} slides={items.map((item) => ({ src: item.url }))} />
    </section>
  )
}

export default HomeGallery