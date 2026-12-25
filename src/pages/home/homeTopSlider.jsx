import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import { ArrowRight, MapPin, Tickets } from "lucide-react"
import { Link } from "react-router-dom"

import "swiper/css"
import "swiper/css/effect-fade"

const DELAY = 6000

const css = `
@keyframes hs-zoom { from { transform: scale(1.08); } to { transform: scale(1); } }
@keyframes hs-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes hs-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.hs-slide.swiper-slide-active .hs-img { animation: hs-zoom ${DELAY + 2000}ms ease-out forwards; }
.hs-in { opacity: 0; }
.hs-slide.swiper-slide-active .hs-in { animation: hs-rise 1s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, .3s); }
.hs-fill { transform-origin: left; animation: hs-fill ${DELAY}ms linear forwards; }
@media (prefers-reduced-motion: reduce) {
  .hs-slide.swiper-slide-active .hs-img, .hs-fill { animation: none; }
  .hs-in { opacity: 1; animation: none !important; }
}
`

const HomeTopSlider = () => {
  const { t } = useTranslation()
  const swiperRef = useRef(null)
  const [active, setActive] = useState(0)

  const slides = [
    "https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg",
    "https://turkmenistan.gov.tm/storage/app/media/Images/2021/08-2021/28082021/2808-me4et.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/5/5a/Khiva%2C_Kalta_Minor_Minaret%2C_Uzbekistan_%286132641582%29.jpg",
  ].map((image, i) => ({
    image,
    title: t(`home_slider.slides.slide_${i + 1}.title`),
    subtitle: t(`home_slider.slides.slide_${i + 1}.subtitle`),
  }))

  const splitTitle = (title) => {
    const words = title.split(" ")
    const cut = words.length > 2 ? words.length - 2 : words.length - 1
    return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")]
  }

  return (
    <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#0f2440]">
      <style>{css}</style>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        autoplay={{ delay: DELAY, disableOnInteraction: false }}
        loop
        onSwiper={(s) => (swiperRef.current = s)}
        onSlideChange={(s) => setActive(s.realIndex)}
        className="h-full w-full"
      >
        {slides.map((slide, i) => {
          const [first, accent] = splitTitle(slide.title)
          return (
            <SwiperSlide key={slide.image} className="hs-slide relative h-full w-full overflow-hidden">
              <img
                className="hs-img absolute inset-0 h-full w-full object-cover"
                src={slide.image}
                alt=""
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="pointer-events-none absolute inset-0 bg-black/30" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

              <div className="container absolute inset-0 z-10 flex flex-col items-start justify-end pb-16 max-md:pb-24">
                <p className="hs-in textFont mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/95 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0f2440] max-sm:mb-3.5" style={{ "--d": ".2s" }}>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#d3ad59]" />
                  {t("home_slider.museum_label")}
                </p>
                <h1 className="hs-in titleFont max-w-3xl text-7xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] max-xl:text-6xl max-lg:text-5xl max-sm:text-[34px]" style={{ "--d": ".35s" }}>
                  {first} <span className="text-[#e7c574]">{accent}</span>
                </h1>
                <p className="hs-in textFont mt-4 flex items-center gap-2.5 text-xl text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] max-sm:mt-3 max-sm:text-base" style={{ "--d": ".5s" }}>
                  <MapPin size={20} className="shrink-0 text-[#e7c574]" />
                  {slide.subtitle}
                </p>
                <div className="hs-in mt-7 flex flex-wrap gap-3 max-sm:mt-5" style={{ "--d": ".65s" }}>
                  <Link to="/tickets" className="titleFont inline-flex items-center gap-2.5 rounded-full bg-[#d3ad59] px-8 py-4 font-semibold text-[#0f2440] duration-300 hover:bg-[#e7c574] max-sm:px-6 max-sm:py-3.5 max-sm:text-sm">
                    <Tickets size={18} />
                    {t("buy_ticket")}
                  </Link>
                  <Link to="/aboutmuseum" className="titleFont inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/15 px-8 py-4 font-semibold text-white backdrop-blur-sm duration-300 hover:border-[#e7c574] hover:bg-white/25 max-sm:px-6 max-sm:py-3.5 max-sm:text-sm">
                    {t("home_slider.about_museum")}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>

      <div className="container pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-end gap-3 max-md:bottom-4 max-md:justify-start">
        {slides.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => swiperRef.current?.slideToLoop(i)}
            aria-label={t("home_slider.slide_aria", { index: i + 1 })}
            aria-current={i === active}
            className={`pointer-events-auto relative h-20 w-28 cursor-pointer overflow-hidden rounded-2xl border-[2px] bg-white duration-300 max-md:h-12 max-md:w-16 max-md:rounded-xl ${i === active ? "border-[#d3ad59]" : "border-white opacity-75 hover:opacity-100"}`}
          >
            <img className="h-full w-full object-cover" src={slide.image} alt="" />
            {i === active && <span key={active} className="hs-fill absolute inset-x-0 bottom-0 h-1 bg-[#d3ad59]" />}
          </button>
        ))}
      </div>
    </section>
  )
}

export default HomeTopSlider
