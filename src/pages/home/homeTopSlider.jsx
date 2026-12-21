import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import { ChevronLeft, ChevronRight, MapPin, Ticket } from "lucide-react"

import "swiper/css"
import "swiper/css/effect-fade"

const DELAY = 6000

const css = `
@keyframes hs-zoom { from { transform: scale(1); } to { transform: scale(1.14); } }
@keyframes hs-rise { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
@keyframes hs-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes hs-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.hs-img { transform: scale(1); }
.hs-slide.swiper-slide-active .hs-img { animation: hs-zoom ${DELAY + 2500}ms linear forwards; }
.hs-in { opacity: 0; }
.hs-slide.swiper-slide-active .hs-in { animation: hs-rise .9s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, .3s); }
.hs-line { transform-origin: left; transform: scaleX(0); }
.hs-slide.swiper-slide-active .hs-line { animation: hs-line .9s ease-out .2s forwards; }
.hs-fill { transform-origin: left; animation: hs-fill ${DELAY}ms linear forwards; }
@media (prefers-reduced-motion: reduce) {
  .hs-slide.swiper-slide-active .hs-img, .hs-fill { animation: none; }
  .hs-in, .hs-line { opacity: 1; transform: none; animation: none !important; }
}
`

const pad = (n) => String(n).padStart(2, "0")

const arrow =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white backdrop-blur-sm duration-300 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#1f3a5c] max-sm:hidden"

const HomeTopSlider = () => {
  const { t } = useTranslation()
  const swiperRef = useRef(null)
  const [active, setActive] = useState(0)

  const slidesData = [
    {
      id: 1,
      image: "https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg",
      title: t("home_slider.slides.slide_1.title"),
      subtitle: t("home_slider.slides.slide_1.subtitle"),
    },
    {
      id: 2,
      image: "https://turkmenistan.gov.tm/storage/app/media/Images/2021/08-2021/28082021/2808-me4et.jpg",
      title: t("home_slider.slides.slide_2.title"),
      subtitle: t("home_slider.slides.slide_2.subtitle"),
    },
    {
      id: 3,
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Khiva%2C_Kalta_Minor_Minaret%2C_Uzbekistan_%286132641582%29.jpg",
      title: t("home_slider.slides.slide_3.title"),
      subtitle: t("home_slider.slides.slide_3.subtitle"),
    },
  ]

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#000]">
      <style>{css}</style>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1400}
        autoplay={{ delay: DELAY, disableOnInteraction: false }}
        loop
        onSwiper={(s) => (swiperRef.current = s)}
        onSlideChange={(s) => setActive(s.realIndex)}
        className="h-full w-full"
      >
        {slidesData.map((slide, i) => (
          <SwiperSlide key={slide.id} className="hs-slide relative h-full w-full overflow-hidden">
            <img
              className="hs-img absolute inset-0 h-full w-full object-cover"
              src={slide.image}
              alt={slide.title}
              loading={i === 0 ? "eager" : "lazy"}
            />

            <div className="absolute inset-0 z-10 bg-[#0006]" />
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0b1f38]/5 via-[#0b1f38]/5 to-transparent" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b1f38]/30 via-[#0b1f38]/10 to-transparent" />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0b1f38]/30 via-transparent to-transparent" />

            <div className="container absolute inset-0 z-20 flex flex-col justify-end pb-28 text-white max-sm:pb-24">
              <p className="hs-in titleFont mb-5 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.4em] text-[#d3ad59]" style={{ "--d": ".2s" }}>
                <span className="hs-line h-px w-14 bg-[#d3ad59]" />
                {t("home_slider.museum_label")}
              </p>

              <h1
                className="hs-in titleFont max-w-4xl text-6xl font-semibold leading-[1.1] tracking-wide text-shadow-[2px_2px_20px_#0008] max-lg:text-5xl max-md:text-4xl max-sm:text-3xl"
                style={{ "--d": ".4s" }}
              >
                {slide.title}
              </h1>

              <p className="hs-in textFont mt-6 flex items-center gap-3 text-lg font-medium text-white/90 max-sm:mt-4 max-sm:text-sm" style={{ "--d": ".65s" }}>
                <MapPin className="text-[#d3ad59]" size={20} />
                {slide.subtitle}
              </p>

              {/* <div className="hs-in mt-9 flex flex-wrap gap-4 max-sm:mt-6 max-sm:gap-3" style={{ "--d": ".85s" }}>
                <Link
                  to="/tickets"
                  className="titleFont flex items-center gap-2 rounded-full bg-[#d3ad59] px-8 py-3.5 font-semibold text-[#1f3a5c] duration-300 hover:bg-white max-sm:px-6 max-sm:py-3 max-sm:text-sm"
                >
                  <Ticket size={18} />
                  {t("buy_ticket")}
                </Link>
                <Link
                  to="/aboutmuseum"
                  className="titleFont rounded-full border border-white/50 px-8 py-3.5 font-semibold text-white backdrop-blur-sm duration-300 hover:border-white hover:bg-white/15 max-sm:px-6 max-sm:py-3 max-sm:text-sm"
                >
                  {t("home_slider.about_museum")}
                </Link>
              </div> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="container absolute inset-x-0 bottom-0 z-30 pb-8 max-sm:pb-6">
        <div className="flex items-center justify-between gap-6 border-t border-white/20 pt-5">
          <div className="flex w-[min(460px,100%)] gap-3">
            {slidesData.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => swiperRef.current?.slideToLoop(i)}
                aria-label={t("home_slider.slide_aria", { index: i + 1 })}
                className="group relative h-6 flex-1 cursor-pointer"
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 duration-200 group-hover:h-1">
                  {i < active && <span className="absolute inset-0 bg-[#d3ad59]" />}
                  {i === active && <span key={active} className="hs-fill absolute inset-0 bg-[#d3ad59]" />}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-5 text-white">
            <p className="titleFont whitespace-nowrap tabular-nums">
              <span className="text-3xl font-semibold text-[#d3ad59] max-sm:text-2xl">{pad(active + 1)}</span>
              <span className="text-sm text-white/60"> / {pad(slidesData.length)}</span>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => swiperRef.current?.slidePrev()} aria-label={t("home_slider.prev_aria")} className={arrow}>
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => swiperRef.current?.slideNext()} aria-label={t("home_slider.next_aria")} className={arrow}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeTopSlider
