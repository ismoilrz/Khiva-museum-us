import { ArrowRight, Tickets } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import Pick from "../../assets/homeIntro.webp"

const HomeIntro = () => {
  const { t } = useTranslation()

  return (
    <section className="home-intro bg-[#f5f6fa]">
      <div className="container grid grid-cols-2 items-center gap-16 py-24 max-lg:grid-cols-1 max-lg:gap-10 max-sm:py-14">
        <div className="aspect-[4/3] overflow-hidden rounded-3xl">
          <img className="h-full w-full object-cover" src={Pick} alt={t("home_intro.title")} />
        </div>
        <div>
          <h2 className="titleFont text-[44px] font-bold leading-[1.15] text-[#2f5688] max-sm:text-[30px]">{t("home_intro.title")}</h2>
          <p className="textFont mt-6 text-lg leading-8 text-[#000]/80 max-sm:text-[15px] max-sm:leading-7">{t("home_intro.description")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/tickets" className="titleFont inline-flex items-center gap-2.5 rounded-xl bg-[#0067c8] px-7 py-4 font-semibold text-white duration-300 hover:bg-[#3d6598]">
              <Tickets size={18} className="text-[#e4c47a]" />
              {t("buy_ticket")}
            </Link>
            <Link to="/aboutmuseum" className="titleFont inline-flex items-center gap-2.5 rounded-xl border border-[#0067c8]/15 bg-white px-7 py-4 font-semibold text-[#2f5688] duration-300 hover:border-[#d3ad59]">
              {t("home_intro.details")}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeIntro