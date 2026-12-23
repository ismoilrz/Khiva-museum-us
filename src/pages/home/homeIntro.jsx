import { Tickets } from "lucide-react"
import { useTranslation } from "react-i18next"
import Pick from "../../assets/homeIntro.webp"
import Nq from "../../assets/naqsh1-removebg-preview.png"
import { Link } from "react-router-dom"

const HomeIntro = () => {
  const { t } = useTranslation()

  return (
    <section className="home-intro relative overflow-hidden bg-white">
      
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,#fff_30%,transparent_75%)]" />

      <div className="container relative flex items-center gap-20 py-24 max-xl:gap-12 max-lg:flex-col-reverse max-lg:gap-10 max-lg:py-14 max-sm:py-10">
        <div className="lg:w-[52%] max-lg:text-center">
          <h1 className="titleFont text-[54px] font-medium leading-[1.15] tracking-[-0.01em] text-[#1f3a5c] max-xl:text-[46px] max-lg:text-[40px] max-sm:text-[28px]">
            {t("home_intro.title")}
          </h1>

          <div className="my-6 h-7 w-[70%] max-sm:hidden max-lg:mx-auto">
            <img className="h-full w-full object-contain object-left opacity-80 max-lg:object-center" src={Nq} alt="" />
          </div>

          <p className="textFont max-w-[34rem] text-lg text-justify leading-8 text-[#1f3a5c]/75 max-lg:mx-auto max-sm:mt-5 max-sm:text-[15px] max-sm:leading-7">
            {t("home_intro.description")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 max-lg:justify-center max-sm:mt-8">
            <Link
              to="/tickets"
              className="titleFont group inline-flex items-center gap-2.5 rounded-full bg-[#1f3a5c] px-8 py-4 text-[15px] font-semibold text-white duration-300 hover:bg-[#2b4d78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d3ad59]"
            >
              {t("buy_ticket")}
              <Tickets size={18} className="text-[#d3ad59]" />
            </Link>

            <Link
              to="/aboutmuseum"
              className="titleFont inline-flex items-center rounded-full border border-[#1f3a5c]/20 bg-white px-8 py-4 text-[15px] font-semibold text-[#1f3a5c] shadow-[0_10px_24px_-16px_rgba(31,58,92,0.45)] duration-300 hover:border-[#d3ad59] hover:text-[#8a6a1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d3ad59]"
            >
              {t("home_intro.details")}
            </Link>
          </div>
        </div>

        <div className="relative pb-5 pr-5 lg:w-[48%] max-lg:mx-auto max-lg:w-[70%] max-md:w-[80%] max-sm:w-[88%]">
          <span className="pointer-events-none absolute bottom-0 left-5 right-0 top-5 rounded-t-full border border-[#d3ad59]/70" />

          <div className="relative overflow-hidden rounded-t-full bg-[#f3efe6] ring-1 ring-[#1f3a5c]/10">
            <img className="block w-full" src={Pick} alt="" />
            <span className="pointer-events-none absolute inset-0 rounded-t-full shadow-[inset_0_0_60px_rgba(11,31,56,0.25)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeIntro