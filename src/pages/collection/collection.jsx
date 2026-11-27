import { useEffect, useState } from 'react'
import Api from '../../api/api.service'
import { useTranslation } from 'react-i18next'
import { ChevronRight, Images } from 'lucide-react'
import Loading from '../../components/loader/loading'
import { Link } from 'react-router-dom'

const CollectionCard = ({ item, index, currentLang }) => {
  const images = item.images || []
  const [active, setActive] = useState(0)
  const mainImg = images[active]?.url
  const reverse = index % 2 === 1

  return (
    <article
      className={`group relative flex items-center gap-12 max-lg:gap-8 max-lg:flex-col ${
        reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      }`}
    >
      <div className='relative w-[42%] max-lg:w-full max-lg:max-w-[420px] shrink-0'>
        <div
          className={`absolute inset-0 rounded-t-2xl rounded-b-2xl border-2 border-[#d3ad59] duration-500 group-hover:translate-x-0 group-hover:translate-y-0 ${
            reverse ? '-translate-x-4 translate-y-4' : 'translate-x-4 translate-y-4'
          }`}
        />

        <div className='relative h-[460px] max-sm:h-[380px] rounded-t-2xl rounded-b-2xl overflow-hidden bg-[#e9e4d6] shadow-[0_20px_40px_-20px_#2b4d78aa]'>
          {mainImg ? (
            <img
              key={mainImg}
              className='h-full w-full object-cover duration-700 group-hover:scale-105'
              src={mainImg}
              alt={item.title?.[currentLang] || ''}
            />
          ) : (
            <div className='h-full w-full flex items-center justify-center text-[#d3ad59]'>
              <Images size={48} strokeWidth={1.2} />
            </div>
          )}

          {images.length > 1 && (
            <span className='absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#2b4d78]/90 text-white text-xs px-3 py-1 rounded-full'>
              <Images size={14} /> {images.length}
            </span>
          )}
        </div>

        {images.length > 1 && (
          <div className='relative mt-6 flex gap-3 justify-center'>
            {images.slice(0, 4).map((img, i) => (
              <button
                key={img.url + i}
                type='button'
                onClick={() => setActive(i)}
                className={`h-14 w-14 rounded-lg overflow-hidden border-2 duration-200 cursor-pointer ${
                  active === i ? 'border-[#d3ad59] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img className='h-full w-full object-cover' src={img.url} alt='' />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className='relative flex-1 min-w-0'>
       

        <div className='relative'>
          <h4 className='text-[32px] max-sm:text-[26px] titleFont font-semibold leading-tight line-clamp-2 text-[#2b4d78]'>
            {item.title?.[currentLang]}
          </h4>

          <span className='my-5 flex items-center gap-2 text-[#d3ad59]'>
            <span className='h-px w-12 bg-[#d3ad59]' />
            <span className='text-[10px]'>◆</span>
            <span className='h-px w-4 bg-[#d3ad59]' />
          </span>

          <div
            className='text-justify line-clamp-6 text-gray-600 textFont leading-relaxed'
            dangerouslySetInnerHTML={{ __html: item.description?.[currentLang] }}
          ></div>

          <Link to={`/collection/${item.slug}`} className='mt-7 inline-flex items-center gap-2 pl-6 pr-4 py-2.5 rounded-full border-2 bg-[#2b4d78] text-[#fff] font-semibold duration-300 hover:bg-[#2b4d78] hover:text-white cursor-pointer group/btn'>
            Batafsil
            <span className='w-7 h-7 rounded-full text-white flex items-center justify-center duration-300 group-hover/btn:translate-x-1'>
              <ChevronRight size={16} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}

const Collection = () => {
  const [ data, setData ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ error, setError ] = useState(null)

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async() => {
      try {
        const res = await Api.get('/collection')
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
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>Xiva muzeyi</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>Muzey Kollektsiyasi</h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
        {/* <div className='absolute -bottom-px left-0 w-full h-10 bg-[#fff] rounded-t-[50%] z-20' /> */}
      </div>

      <div className='bg-[#]'>
        {loading ? (
          <div className='flex justify-center items-center py-20'>
            <Loading />
          </div>
        ) : error ? (
          <p className='text-center text-red-500 py-20'>{error}</p>
        ) : (
          <div className='container py-20 max-sm:py-12 flex flex-col gap-28 max-sm:gap-20'>
            {data.length === 0 && (
              <p className='text-center text-gray-500'>Hozircha ma'lumot yo'q</p>
            )}

            {data.map((item, index) => (
              // <Link to={`/collection/${item.slug}`}>
                <CollectionCard key={item.id} item={item} index={index} currentLang={currentLang} />
              // </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Collection