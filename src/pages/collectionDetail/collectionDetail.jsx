import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"
import { useTranslation } from "react-i18next"
import { ArrowLeft, CalendarFold, Eye, ZoomIn } from "lucide-react"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Seo from "../../components/seo/Seo"

const CollectionDetail = () => {
  const { slug } = useParams()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get(`/collection/${slug}`)
        setItem(res.data.data || res.data.collection || res.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Xatolik")
      } finally {
        setLoading(false)
      }
    }

    if (slug) fetchData()
  }, [slug])

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  if (loading)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loading />
      </div>
    )
  if (error) return <p className="py-20 text-center text-red-500">{error}</p>
  if (!item) return null

  const images = item.images || []
  const title = item.title?.[currentLang]

  return (
    <div className="bg-white">
      <Seo
        title={title}
        description={item?.content?.[currentLang]}
        image={images[0]?.url}
        type="article"
      />
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img
          className="h-full w-full scale-105 object-cover blur-[3px]"
          src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"
          alt=""
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">Xiva muzeyi</span>
          <h1 className="titleFont line-clamp-1 px-4 text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">
            {title}
          </h1>
          <span className="mt-4 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
        </div>
      </div>

      <div className="container py-12 max-sm:py-8">
        

        <div className="grid grid-cols-[1.1fr_1fr] items-start gap-12 max-lg:grid-cols-1 max-lg:gap-8">
          <div className="lg:sticky lg:top-18">
            <div className="relative">
              <span className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border-2 border-[#d3ad59] max-sm:hidden" />

              <div
                onClick={() => images.length && setLightboxIndex(activeIndex)}
                className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-[#1f3a5c]/5 shadow-[0_15px_40px_-15px_rgba(31,58,92,0.45)]"
              >
                {images[activeIndex]?.url ? (
                  <img
                    className="h-full w-full object-cover duration-500 group-hover:scale-105"
                    src={images[activeIndex].url}
                    alt={title || ""}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl text-[#d3ad59]">❖</div>
                )}

                <div className="absolute inset-0 flex items-center justify-center bg-[#1f3a5c]/0 duration-300 group-hover:bg-[#1f3a5c]/30">
                  <ZoomIn className="scale-75 text-white opacity-0 duration-300 group-hover:scale-100 group-hover:opacity-100" size={40} />
                </div>

                {images.length > 1 && (
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#1f3a5c]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {activeIndex + 1} / {images.length}
                  </span>
                )}
              </div>
            </div>

            {images.length > 1 && (
              <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={img.id || img._id || i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 duration-200 ${
                      i === activeIndex
                        ? "border-[#d3ad59] opacity-100"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img className="h-full w-full object-cover" src={img.url} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-[#d3ad59] px-4 py-1.5 text-sm font-semibold text-[#1f3a5c]">
                <CalendarFold size={16} /> {formatDate(item.createdAt)}
              </span>
              {item.views !== undefined && (
                <span className="flex items-center gap-2 rounded-full border border-[#1f3a5c]/15 px-4 py-1.5 text-sm text-[#2b4d78]">
                  <Eye size={16} className="text-[#d3ad59]" /> {item.views}
                </span>
              )}
            </div>

            <h2 className="titleFont text-4xl font-bold leading-tight text-[#2b4d78] max-sm:text-2xl">{title}</h2>

            <span className="my-6 flex items-center gap-3 text-[#d3ad59]">
              <span className="h-px w-16 bg-[#d3ad59]" />
              <span className="text-sm">❖</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#d3ad59]/60 to-transparent" />
            </span>

            <div
              className="textFont text-justify space-y-4 text-lg leading-relaxed text-[#1f3a5c]/80 max-sm:text-sm [&_p]:mb-4"
              dangerouslySetInnerHTML={{ __html: item.content?.[currentLang] }}
            />
          </div>
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={images.map((img) => ({ src: img.url }))}
      />
    </div>
  )
}

export default CollectionDetail