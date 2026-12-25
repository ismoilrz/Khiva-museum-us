import { Icon } from "@iconify/react"
import { MapPin, Phone, Mail } from "lucide-react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Logo from "../../assets/logo.png"

const museumLinks = [
  { to: "/", key: "home" },
  { to: "/aboutmuseum", key: "about" },
  { to: "/collection", key: "collection" },
  { to: "/gallery", key: "gallery" },
]

const infoLinks = [
  { to: "/news", key: "news" },
  { to: "/announcements", key: "announcements" },
  { to: "/contact", key: "contact" },
]

const socials = [
  { icon: "akar-icons:instagram-fill", key: "instagram", href: "https://www.instagram.com/khivamuseumuzb" },
  { icon: "akar-icons:facebook-fill", key: "facebook", href: "https://www.facebook.com/Khivamuseumuzb/" },
  { icon: "akar-icons:telegram-fill", key: "telegram", href: "https://t.me/khivamuseum" },
  { icon: "akar-icons:youtube-fill", key: "youtube", href: "https://www.youtube.com/@khivamuseum.2025" },
]

const Title = ({ children }) => (
  <div className="mb-5">
    <h3 className="titleFont text-[12px] font-semibold uppercase tracking-[0.22em] text-white">{children}</h3>
    <span className="mt-2 block h-px w-8 bg-[#d3ad59]" />
  </div>
)

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    className="textFont w-fit text-[14px] text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-[#f0d58a]"
  >
    {children}
  </Link>
)

const Skyline = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[340px] w-full text-[#d3ad59] opacity-20 max-lg:h-[260px] max-sm:h-[200px]"
    viewBox="0 0 1600 300"
    preserveAspectRatio="xMidYMax slice"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M0 299 H1600" />

    <path d="M0 250 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 V299" />
    <path d="M1446 299 V250 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14 v-10 h14 v10 h14" />

    <path d="M154 299 L160 214 H196 L202 299 M156 214 C156 184 200 184 200 214 Z M178 192 V176" />
    <path d="M262 299 L268 214 H304 L310 299 M264 214 C264 184 308 184 308 214 Z M286 192 V176" />
    <path d="M200 232 H264 M214 299 V268 Q232 240 250 268 V299" />

    <path d="M340 299 V250 H430 V299 M346 250 C346 204 424 204 424 250 M385 216 V200 M370 299 V276 Q385 258 400 276 V299" />

    <path d="M486 299 L492 118 H566 L572 299 M482 118 H576 V106 H482 Z M492 106 V96 H566 V106" />
    <path d="M491 142 H567 M491 154 H567 M490 184 H568 M490 196 H568 M488 226 H570 M488 238 H570 M487 268 H571 M487 280 H571" />
    <path d="M492 169 l9 -9 9 9 9 -9 10 9 10 -9 9 9 9 -9 9 9" />

    <path d="M620 299 V150 H760 V299 M632 299 V162 H748 V299 M650 299 V226 Q652 192 690 178 Q728 192 730 226 V299" />
    <path d="M620 150 V138 H760 V150 M668 299 V252 Q690 226 712 252 V299" />

    <path d="M790 299 V212 H930 V299 M800 212 V192 H920 V212" />
    <path d="M806 192 C786 140 830 108 860 96 C890 108 934 140 914 192" />
    <path d="M860 96 V66 M860 192 V96 M832 192 C826 146 844 116 860 96 M888 192 C894 146 876 116 860 96" />
    <circle cx="860" cy="62" r="4" />
    <path d="M812 299 V250 Q826 230 840 250 V299 M880 299 V250 Q894 230 908 250 V299" />

    <path d="M976 299 L988 52 H1012 L1024 299 M980 52 H1020 V40 H980 Z M986 40 C986 18 1014 18 1014 40 M1000 23 V6" />
    <path d="M987 76 H1013 M986 92 H1014 M984 126 H1016 M983 142 H1017 M981 178 H1019 M981 194 H1019 M979 230 H1021 M978 246 H1022" />

    <path d="M1060 299 V224 H1180 V299 M1080 224 V202 H1160 V224 M1082 202 C1082 138 1158 138 1158 202 M1120 154 V132 M1102 202 C1102 176 1108 164 1120 154 C1132 164 1138 176 1138 202" />
    <path d="M1102 299 V262 Q1120 236 1138 262 V299" />

    <path d="M1226 299 L1232 140 H1248 L1254 299 M1228 140 H1252 V130 H1228 Z M1232 130 C1232 114 1248 114 1248 130 M1240 118 V104" />
    <path d="M1290 299 V246 H1410 V299 M1296 246 C1296 206 1350 206 1350 246 M1356 246 C1356 218 1404 218 1404 246 M1320 299 V274 Q1334 258 1348 274 V299" />

    <path d="M1376 70 a24 24 0 1 0 24 34 a19 19 0 1 1 -24 -34 Z" />
  </svg>
)

const Footer = () => {
  const { t } = useTranslation()
  const address = t("footer.address")

  return (
    <footer className="relative isolate overflow-hidden bg-[#1a4681] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#d3ad59] to-transparent" />

      <div className="relative isolate pb-10">
        <Skyline />
        <div className="container relative grid grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-10 py-14 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:py-10">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img className="h-14 w-auto object-contain" src={Logo} alt={t("footer.logo_alt")} />
              <span className="titleFont text-2xl font-semibold leading-tight">
                {t("footer.brand_prefix")} <span className="text-[#d3ad59]">{t("footer.brand_highlight")}</span>
              </span>
            </Link>

            <p className="textFont mt-4 max-w-xs text-[13px] italic leading-relaxed text-white/70">
              {t("footer.description")}
            </p>

            <div className="textFont mt-5 flex flex-col gap-2.5 text-[13px] text-white/80">
              <a href="mailto:info@khivamuseum.uz" className="flex items-center gap-2.5 transition hover:text-[#f0d58a]">
                <Mail size={15} className="shrink-0 text-[#d3ad59]" />
                info@khivamuseum.uz
              </a>
              <a href="tel:+998556046343" className="flex items-center gap-2.5 transition hover:text-[#f0d58a]">
                <Phone size={15} className="shrink-0 text-[#d3ad59]" />
                +998 55 604 63 43
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map((s) => {
                const label = t(`footer.socials.${s.key}`)
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    aria-label={label}
                    title={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-base text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#2f5688]"
                  >
                    <Icon icon={s.icon} />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <Title>{t("footer.columns.museum")}</Title>
            <nav className="flex flex-col gap-2.5">
              {museumLinks.map((p) => (
                <FooterLink key={p.to} to={p.to}>
                  {t(`footer.museum_links.${p.key}`)}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div>
            <Title>{t("footer.columns.info")}</Title>
            <nav className="flex flex-col gap-2.5">
              {infoLinks.map((p) => (
                <FooterLink key={p.to} to={p.to}>
                  {t(`footer.info_links.${p.key}`)}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div>
            <Title>{t("footer.columns.find_us")}</Title>
            <div className="textFont flex gap-3 text-[14px] text-white/80">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#d3ad59]" />
              <p className="leading-relaxed">{address}</p>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noreferrer"
              className="titleFont mt-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d3ad59] bg-[#d3ad59] px-5 py-2.5 text-sm font-semibold text-[#2f5688] transition-all duration-300 hover:bg-transparent hover:text-[#f0d58a]"
            >
              {t("footer.open_in_maps")}
            </a>
          </div>
        </div>

      </div>

      <div className="relative">
        <div className="container flex items-center justify-between gap-4 border-t border-white/15 py-5 max-sm:flex-col max-sm:text-center">
          <p className="textFont text-[14px] text-white/70">
            {t("footer.copyright")}{" "}
            <a className="font-semibold text-[#f0d58a] hover:underline" href="#">
              Limon.uz
            </a>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("footer.scroll_top_aria")}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-all hover:-translate-y-1 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#2f5688]"
          >
            <Icon icon="bytesize:arrow-top" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer