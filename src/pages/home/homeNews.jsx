import { CalendarFold, ChevronRight, Eye } from "lucide-react"
import { useEffect, useState } from "react"
import Api from "../../api/api.service"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

const HomeNews = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { i18n } = useTranslation()
        const currentLang = i18n.language || "uz"

    useEffect(() => {
        const fetchData = async() => {
            try {
                const res = await Api.get('/news')
                    setData(res.data.data || res.data)
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message)
                } else {
                    setError("Yangiliklarni yuklashda xatolik")
                }
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear(); 
        
        return `${day}.${month}.${year}`;
    }

    if (loading) return <p>Yuklanmoqda</p>
    if (error) return <p>{error}</p>

  return (
    <section className="pb-30">
        <div className="container">
            <div className=" pb-8 w-full flex items-center justify-between">
                <h2 className="text-5xl max-md:text-4xl max-sm:text-3xl titleFont font-semibold text-[#2b4d78]">Yangiliklar</h2>
                <Link to={'/news'} className="duration-200 hover:bg-[#2b4d78] flex items-center gap-2 bg-[#d3ad59] px-4 py-2 rounded-full text-lg text-white textFont">Batafsil <ChevronRight  size={18} /></Link>
            </div>

            <div className="flex max-lg:flex-col-reverse justify-between gap-10 max-lg:gap-20 mt-3">
                <div className="flex flex-col gap-8 max-sm:gap-14 w-[120%] max-lg:w-full">
                    {data.slice(0, 2).map((item) => (
                        <Link to={`/news/${item.slug}`} key={item.id} className="h-[270px] flex gap-4 group cursor-pointer">
                            <div className="h-full max-sm:hidden w-[26%] overflow-hidden rounded-[999px_10px_10px_999px] transition-[border-radius] duration-300 relative group-hover:rounded-[6px]">
                                <img className="h-full w-full transition-transform duration-300 group-hover:scale-110 object-cover" src={item.images?.[0]?.url} alt="" />
                                <div className="inset-0 absolute top-0 left-0 transition-colors duration-300 bg-transparent group-hover:bg-[#0003]"></div>
                            </div>
                                
                            <div className="w-[67%] max-sm:w-[90%] max-sm:mx-auto flex flex-col justify-between">
                                <div>
                                    <span className="flex items-center gap-2 w-full text-lg font-semibold"><CalendarFold size={18} /> {formatDate(item.createdAt)}</span>
                                    <h4 className="text-[24px] line-clamp-2 font-semibold titleFont duration-200 group-hover:underline group-hover:text-[#2b4d78]">{item.title?.[currentLang]}</h4>
                                    <div className="text-justify mt-3 textFont line-clamp-5"
                                    dangerouslySetInnerHTML={{ __html: item.description?.[currentLang]}}></div>
                                </div>
                                <div className="flex w-full justify-between">
                                    <button className="flex items-center gap-1 text-lg duration-200 border-b-1 group-hover:text-[#d3ad59]">Batafsil <ChevronRight size={18} /></button>
                                    <span className="flex items-center gap-1 font-medium"><Eye size={18} /> {item.views}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="w-[90%] max-lg:w-[80%] max-sm:w-full max-lg:mx-auto">
                    {data[3] && (
                        <Link to={`/news/${data[3].slug}`} className="group">
                            <div className="overflow-hidden h-[350px] rounded-lg relative">
                                <img className="w-full h-full object-cover duration-200 group-hover:scale-105" src={data[3].images?.[0].url} alt="" />
                                <div className="inset-0 absolute top-0 left-0 duration-200 bg-transparent group-hover:bg-[#0003]"></div>
                            </div>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <div className="w-full flex justify-between items-center">
                                        <span className="flex items-center gap-2 w-full text-lg font-semibold mt-2"><CalendarFold size={18} /> {formatDate(data[3].createdAt)}</span>
                                        <span className="flex items-center gap-1 font-medium"><Eye size={18} /> {data[3].views}</span>
                                    </div>
                                    <h4 className="text-[24px] font-semibold py-2 titleFont duration-200 group-hover:underline group-hover:text-[#2b4d78]">{data[3].title?.[currentLang]}</h4>
                                    <div className="text-justify textFont line-clamp-3"
                                    dangerouslySetInnerHTML={{ __html: data[3].description?.[currentLang]}}></div>
                                    </div>
                                    <div className="flex w-full justify-between mt-2">
                                        <button className="flex items-center gap-1 text-lg duration-200 border-b-1 group-hover:text-[#d3ad59]">Batafsil <ChevronRight size={18} /></button>
                                    </div>
                                </div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    </section>
  )
}

export default HomeNews