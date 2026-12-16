import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import { ChevronRight } from "lucide-react"

import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import { Link } from "react-router-dom"

const layout = [
  "col-span-2 md:col-span-2",              
  "col-span-1",                            
  "col-span-1 md:row-span-2",              
  "col-span-2 md:col-span-1",              
  "col-span-2 md:col-span-2",             
]

const HomeGallery = () => {
  const { t } = useTranslation()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [isOpen, setIsOpen] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get("/gallery")
        setData(res.data.data || res.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : t("home_gallery.error"))
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <p>{t("home_gallery.loading")}</p>
  if (error) return <p>{error}</p>

  const items = data.slice(0, 5)
  const slides = items.map((item) => ({ src: item.url }))

  const openLightbox = (index) => {
    setPhotoIndex(index)
    setIsOpen(true)
  }

  return (
    <section className="relative pt-0 pb-25">
      <div className="container">
        <div className="flex w-full items-center justify-between pb-8 pt-10">
          <div>
            <span className="textFont text-xs uppercase tracking-[0.35em] text-[#b8913c]">{t("home_gallery.museum_label")}</span>
            <h2 className="titleFont mt-2 text-5xl font-semibold text-[#2b4d78] max-md:text-4xl max-sm:text-3xl">
              {t("home_gallery.title")}
            </h2>
            <span className="mt-3 flex items-center gap-3 text-[#d3ad59]">
              <span className="h-px w-16 bg-[#d3ad59]" />
              <span className="text-sm">❖</span>
              <span className="h-px w-8 bg-[#d3ad59]/50" />
            </span>
          </div>
          <Link to={'/galery'} className="textFont flex items-center gap-2 duration-200 hover:bg-[#2b4d78] rounded-full bg-[#d3ad59] px-4 py-2 text-lg text-white max-sm:px-3 max-sm:text-[14px]">
            {t("home_gallery.details")} <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[200px] md:auto-rows-[240px] md:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.id || item._id || index}
              onClick={() => openLightbox(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-xl shadow-[2px_2px_5px_#000] ${layout[index]}`}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                src={item.url}
                alt="Image"
              />
              <div className="absolute inset-0 bg-transparent duration-300 group-hover:bg-[#0003]" />
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        index={photoIndex}
        slides={slides}
      />
    </section>
  )
}

export default HomeGallery
