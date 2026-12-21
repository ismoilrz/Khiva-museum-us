import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Api from "../../api/api.service"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Loading from "../../components/loader/loading"
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"

const PAGE_SIZE = 8

const getPages = (page, lastPage) => {
  const start = Math.max(1, Math.min(page - 2, lastPage - 4))
  const end = Math.min(lastPage, start + 4)
  const pages = []
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
}

const pageBtn =
  "flex h-11 min-w-11 items-center justify-center rounded-full border border-[#1f3a5c]/15 bg-white px-3 text-sm font-semibold text-[#2b4d78] duration-200 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#1f3a5c]/15 disabled:hover:bg-white disabled:hover:text-[#2b4d78]"

const Gallery = () => {
  const { t } = useTranslation()
  const [ data, setData ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ error, setError ] = useState(null)

  const [ page, setPage ] = useState(1)
  const [ lightboxIndex, setLightboxIndex ] = useState(-1)

  useEffect(() => {
    const fetchData = async() => {
      try {
        const res = await Api.get('/gallery')
        setData(res.data.data || res.data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError(t("gallery_page.error"))
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const totalPages = Math.ceil(data.length / PAGE_SIZE)
  const startIndex = (page - 1) * PAGE_SIZE
  const pageItems = data.slice(startIndex, startIndex + PAGE_SIZE)

  const goTo = (p) => {
    if (p < 1 || p > totalPages || p === page) return
    setPage(p)
  }

  return (
    <section>
      <div className="h-[420px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>{t("gallery_page.banner.eyebrow")}</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>{t("gallery_page.banner.title")}</h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
      </div>

      <div className="container py-16">
        {loading ? (
          <div className="flex justify-center items-center">
            <Loading />
          </div>
        ) : error ? (
          <p className="text-center text-red-500 py-20">{error}</p>
        ) : (
          <>
            <div className="grid grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-[480px]:grid-cols-1 gap-4">
              {pageItems.map((item, i) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxIndex(startIndex + i)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.url}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover duration-500 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f38]/60 via-transparent to-transparent opacity-0 duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#d3ad59] text-[#1f3a5c] opacity-0 shadow-md duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 size={17} />
                  </span>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-16 max-sm:mt-12 flex flex-col items-center gap-4">
                <span className="flex items-center gap-3 text-[#d3ad59]">
                  <span className="h-px w-12 bg-[#d3ad59]" />
                  <span className="text-sm">❖</span>
                  <span className="h-px w-12 bg-[#d3ad59]" />
                </span>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    className={pageBtn}
                    disabled={page <= 1}
                    onClick={() => goTo(page - 1)}
                    aria-label={t("gallery_page.prev_aria")}
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {getPages(page, totalPages).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goTo(p)}
                      className={
                        p === page
                          ? "flex h-11 min-w-11 items-center justify-center rounded-full bg-[#2b4d78] px-3 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(43,77,120,0.8)]"
                          : pageBtn
                      }
                    >
                      {p}
                    </button>
                  ))}

                  <button
                    type="button"
                    className={pageBtn}
                    disabled={page >= totalPages}
                    onClick={() => goTo(page + 1)}
                    aria-label={t("gallery_page.next_aria")}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <p className="titleFont text-sm text-[#2b4d78]/70">
                  {page} / {totalPages}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={data.map((item) => ({ src: item.url }))}
      />
    </section>
  )
}

export default Gallery 