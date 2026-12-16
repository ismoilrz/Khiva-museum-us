import { useEffect, useState } from "react"
import Api from "../../api/api.service"
// import i18n from "../../shared/i18/i18"
import { useTranslation } from "react-i18next"

// import pat from "../../assets/homecollection.jpg"
import { ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

const HomeCollection = () => {
    const [ data, setData ] = useState([])
    const [ loading, setLoading ] = useState(true)
    const [ error, setError ] = useState(null)
    const { t, i18n } = useTranslation()
    const currentLang = i18n.language || "uz"

    useEffect(() => {
        const fetchData = async() => {
            try {
                const res = await Api.get("/collection")
                setData(res.data.data || res.data)
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message)
                } else {
                    setError(t("home_collection.error"))
                }
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    if (loading) return <p>{t("home_collection.loading")}</p>
    if (error) return <p>{error}</p>

    const items = data.slice(0, 3)

  return (
    <section className=" py-25 max-lg:pt-10 bg-no-repeat bg-cover">
        <div className="container">
            <div className="flex flex-col items-center text-center">
                <h1 className="text-5xl max-md:text-4xl max-sm:text-3xl max-md:max-w-[80%] font-semibold titleFont text-[#2b4d78]">{t("home_collection.title")}</h1>
                <p className="text-lg max-w-[65%] max-md:max-w-[90%] max-sm:text-[16px] py-5 textFont">
                    {t("home_collection.description")}
                </p>
            </div>
            <div className="grid gap-5 grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 mt-10">
                {items[0] && (
                    <Link to={`/collection/${items[0].slug}`} className="bg-white group h-[580px] pb-7 shadow-[2px_2px_10px_#0004] rounded-xl p-4">
                        <img className="w-full h-1/2 rounded-lg" src={items[0].images?.[0]?.url} alt="Pick" />
                        <div className="h-1/2 flex flex-col justify-between">
                            <div>

                            <h3 className="text-[26px] line-clamp-1 titleFont font-medium mt-4 mb-2">{items[0].title?.[currentLang]}</h3>
                            <div className="text-justify textFont line-clamp-6"
                                dangerouslySetInnerHTML={{ __html: items[0].description?.[currentLang]}}></div>
                                </div>
                                <div>
                                    <button className="flex gap-2 items-center duration-200 bg-[#d3ad59] group-hover:bg-transparent rounded-full px-4 py-1.5 mt-3 border-2 border-[#d3ad59] text-[#000]">{t("home_collection.details")} <ChevronRight size={18} /></button>
                                </div>
                        </div>
                    </Link>
                )}
                {items[1] && (
                    <Link to={`/collection/${items[1].slug}`} className="bg-white group h-[580px] pb-7 shadow-[2px_2px_10px_#0004] rounded-xl p-4">
                        <img className="w-full h-1/2 rounded-lg" src={items[1].images?.[0]?.url} alt="Pick" />
                        <div className="h-1/2 flex flex-col justify-between">
                            <div>

                            <h3 className="text-[26px] line-clamp-1 titleFont font-medium mt-4 mb-2">{items[1].title?.[currentLang]}</h3>
                            <div className="text-justify textFont line-clamp-6"
                                dangerouslySetInnerHTML={{ __html: items[1].description?.[currentLang]}}></div>
                                </div>
                                <div>
                                    <button className="flex gap-2 items-center duration-200 bg-[#d3ad59] group-hover:bg-transparent rounded-full px-4 py-1.5 mt-3 border-2 border-[#d3ad59] text-[#000]">{t("home_collection.details")} <ChevronRight size={18} /></button>
                                </div>
                        </div>
                    </Link>
                )}
                {items[2] && (
                    <Link to={`/collection/${items[2].slug}`} className="bg-white group h-[580px] pb-7 shadow-[2px_2px_10px_#0004] rounded-xl p-4">
                        <img className="w-full h-1/2 rounded-lg" src={items[2].images?.[0]?.url} alt="Pick" />
                        <div className="h-1/2 flex flex-col justify-between">
                            <div>

                            <h3 className="text-[26px] line-clamp-1 titleFont font-medium mt-4 mb-2">{items[2].title?.[currentLang]}</h3>
                            <div className="text-justify textFont line-clamp-6"
                                dangerouslySetInnerHTML={{ __html: items[2].description?.[currentLang]}}></div>
                                </div>
                                <div>
                                    <button className="flex gap-2 items-center duration-200 bg-[#d3ad59] group-hover:bg-transparent rounded-full px-4 py-1.5 mt-3 border-2 border-[#d3ad59] text-[#000]">{t("home_collection.details")} <ChevronRight size={18} /></button>
                                </div>
                        </div>
                    </Link>
                )}

                
            </div>
        </div>
    </section>
  )
}

export default HomeCollection
