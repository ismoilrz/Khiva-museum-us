import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Loading from "../../components/loader/loading"

const PAGE_SIZE = 8

const Gallery = () => {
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
          setError("Xatolik")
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

  return (
    <section>
      <div className="h-[420px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>Xiva muzeyi</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>Galereya</h1>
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
                  className="aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.url}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover duration-500 hover:scale-110"
                  />
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center flex-wrap gap-2 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-full border duration-200 cursor-pointer ${
                      p === page
                        ? "bg-[#2b4d78] border-[#2b4d78] text-white"
                        : "border-[#2b4d78] text-[#2b4d78] hover:bg-[#d3ad59] hover:border-[#d3ad59] hover:text-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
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