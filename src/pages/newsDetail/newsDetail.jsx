import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import Loading from "../../components/loader/loading"
import { CalendarDays, Eye, ArrowLeft } from "lucide-react"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

const NewsDetail = () => {
  const { slug } = useParams() 
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true)
        const res = await Api.get(`/news/${slug}`)
        const responseData = res.data.data || res.data.news || res.data
        setItem(responseData)
      } catch (err) {
        if (err instanceof Error){
            setError(err.message)
        } else {
            setError("Xatolik")
        }
      } finally {
        setLoading(false)
      }
    }

    if (slug) fetchDetail()
  }, [slug])

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><Loading /></div>
  if (error) return <p className="text-center text-red-500 py-20">{error}</p>
  if (!item) return null

  const images = item.images || []

  return (
    <div className="bg-white min-h-screen">
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>Xiva muzeyi</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont line-clamp-1 px-4 text-shadow-[2px_2px_10px_#0006]'>
            {item.title?.[currentLang]}
          </h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
      </div>

      <div className="container mx-auto py-14 max-sm:py-8 px-4">
        

        <div className="flex items-center gap-6 text-sm text-[#2b4d78] mb-6">
          <span className="flex items-center gap-1.5 font-semibold titleFont">
            <CalendarDays size={16} className="text-[#d3ad59]" />
            {formatDate(item.createdAt)}
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Eye size={16} className="text-[#d3ad59]" />
            {item.views ?? 0}
          </span>
        </div>

        <h2 className="text-3xl max-sm:text-2xl font-bold titleFont text-[#2b4d78] mb-6 leading-tight">
          {item.title?.[currentLang]}
        </h2>

        {images[0]?.url && (
          <div 
            onClick={() => setLightboxIndex(0)} 
            className="w-full h-[500px] max-sm:h-[260px] rounded-xl overflow-hidden mb-8 shadow-md bg-gray-100 cursor-pointer"
          >
            <img className="w-full h-full object-cover" src={images[0].url} alt="" />
          </div>
        )}

        <div 
          className="textFont text-lg max-sm:text-sm leading-relaxed text-justify space-y-4"
          dangerouslySetInnerHTML={{ __html: item.description?.[currentLang] }}
        />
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

export default NewsDetail