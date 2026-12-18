import { Tickets } from "lucide-react"
import { useTranslation } from "react-i18next"
import Pick from "../../assets/homeIntro.webp"
import Nq from "../../assets/naqsh1-removebg-preview.png"
import { Link } from "react-router-dom"

const HomeIntro = () => {
  const { t } = useTranslation()

  return (
    <section className="home-intro">
        <div className="container flex py-20 gap-6 max-lg:flex-col-reverse">
            <div className="max-w-1/2 max-lg:max-w-full">
            <h1 className="titleFont leading-[130%] max-lg:mt-4 max-sm:mt-1 font-medium max-lg:text-center max-lg:text-[40px] max-sm:text-2xl text-[50px]">{t("home_intro.title")}</h1>
            <div className="h-10 w-[90%] max-sm:hidden my-3"><img className="h-full w-full object-cover max-lg:ml-15 max-md:ml-8 ml-[-10px]" src={Nq} alt="" /></div>
            <p className="text-lg max-sm:mt-6 max-sm:text-sm textFont max-w-[90%] max-lg:max-w-[95%] text-justify max-lg:mx-auto">
                {t("home_intro.description")}
            </p>
            <div className="flex gap-1 mt-6 max-lg:w-full max-lg:flex max-lg:justify-center max-md:pt-6">
                <Link to={"/tickets"} className="flex items-center gap-2 px-4 border-2 text-white bg-[#d3ad59] border-[#d3ad59] py-2 bg-none rounded-l-full bg-cover bg-center">{t("buy_ticket")} <Tickets size={18} /></Link>
                <Link to={"/aboutmuseum"} className="px-4 border-2 text-white bg-[#d3ad59] border-[#d3ad59] py-2 bg-none rounded-r-full bg-cover bg-center">{t("home_intro.details")}</Link>
            </div>
        </div>
        <div className="h-full max-lg:w-[70%] max-md:w-[80%] max-sm:w-[90%] max-lg:mx-auto">
            <img className="rounded-t-full" src={Pick} alt="" />
        </div>
        </div>
    </section>
  )
}

export default HomeIntro
