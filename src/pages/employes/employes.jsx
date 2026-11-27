import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import { CalendarFold } from "lucide-react"
import gerb from "../../assets/gerp.png"
import Loading from "../../components/loader/loading"

const Employes = () => {
  const [ data, setData ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ error, setError ] = useState(null)

  const { i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async() => {
      try {
        const res = await Api.get('/employees')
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

  const formatDateDDMMYYYY = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    
    return `${day}.${month}.${year}`;
  };

  return (
    <section>
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>Xiva muzeyi</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>Xodimlar</h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
      </div>

      <div className="container py-20">
        {loading ? (
          <div className="flex justify-center items-center">
            <Loading />
          </div>
        ) : error ? (
          <p className="text-center text-red-500 text-lg">{error}</p>
        ) : (
          <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-5">
            {data.map((item) => (
              <div key={item.id} className="flex flex-col items-center justify-between h-[340px] emp shadow-[2px_2px_10px_#0005] pt-8 pb-3">
                <div className="w-full flex justify-center flex-col items-center">
                  <div className="w-25 h-25 rounded-full overflow-hidden">
                    <img className="h-full w-full object-cover" src={item.images?.[0]?.url} alt="Image" />
                  </div>
                  <div>
                    <h4 className="text-[22px] text-center py-2 font-semibold titleFont">{item.fullName}</h4>
                    <div className="textFont text-lg text-center"
                         dangerouslySetInnerHTML={{ __html: item.position?.[currentLang]}}></div>
                  </div>
                </div>

                <div className="w-full flex justify-between px-4">
                  <span className="text-black flex items-center gap-2 titleFont font-medium"><CalendarFold size={18} stroke="#2b4d78" strokeWidth={2.5} /> {formatDateDDMMYYYY(item.birthDate)}</span>
                  <img className="w-8 h-8" src={gerb} alt="" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Employes