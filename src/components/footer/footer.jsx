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
  { icon: "akar-icons:instagram-fill", key: "instagram", href: "#" },
  { icon: "akar-icons:facebook-fill", key: "facebook", href: "#" },
  { icon: "akar-icons:telegram-fill", key: "telegram", href: "#" },
  { icon: "akar-icons:youtube-fill", key: "youtube", href: "#" },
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
    className="textFont w-fit text-[14px] text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-[#d3ad59]"
  >
    {children}
  </Link>
)

const Landscape = () => (
  <div className="relative h-[200px] w-full overflow-hidden sm:h-[260px] lg:h-[320px]">
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1600 320"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footer-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3ad59" stopOpacity="0" />
          <stop offset="1" stopColor="#d3ad59" stopOpacity="0.3" />
        </linearGradient>

        <pattern id="footer-crenel" width="28" height="200" patternUnits="userSpaceOnUse" patternTransform="translate(0 186)">
          <rect x="0" y="0" width="16" height="8" fill="#0b4a8a" />
          <rect x="0" y="8" width="28" height="192" fill="#0b4a8a" />
        </pattern>

        <pattern id="footer-hatch" width="16" height="12" patternUnits="userSpaceOnUse">
          <path d="M2 10 L4 4 M8 11 L9 6 M13 10 L14 5" stroke="#00356b" strokeWidth="1" strokeLinecap="round" fill="none" />
        </pattern>

        <clipPath id="footer-kalta-clip">
          <path d="M588 262 L592 130 H648 L652 262 Z" />
        </clipPath>
        <clipPath id="footer-islam-clip">
          <path d="M1000 262 L1004 96 H1020 L1024 262 Z" />
        </clipPath>

        <g id="footer-tuft" stroke="#00356b" strokeWidth="1.3" strokeLinecap="round" fill="none">
          <path d="M0 0 L-3 -9 M0 0 L0 -12 M0 0 L3 -9 M0 0 L-6 -5 M0 0 L6 -5" />
        </g>

        <g id="footer-camel" fill="#00356b" stroke="#00356b" strokeLinecap="round">
          <path
            d="M4 -24 C4 -32 14 -34 22 -33 C26 -40 32 -40 34 -33 C38 -40 44 -40 46 -32 C52 -32 56 -28 56 -24 C56 -18 50 -16 44 -16 L12 -16 C6 -16 4 -19 4 -24 Z"
            strokeWidth="0"
          />
          <path d="M50 -28 C58 -30 60 -40 62 -48" fill="none" strokeWidth="5" />
          <path d="M60 -49 C64 -52 70 -50 72 -47 C70 -45 65 -44 62 -45 Z" strokeWidth="0" />
          <path d="M10 -18 L8 0 M18 -18 L20 0 M40 -18 L38 0 M48 -18 L50 0" fill="none" strokeWidth="3" />
          <path d="M4 -26 Q0 -22 1 -14" fill="none" strokeWidth="1.6" />
          <path d="M14 -22 H44" fill="none" stroke="#d3ad59" strokeWidth="2" />
        </g>
      </defs>

      <rect x="0" y="60" width="1600" height="260" fill="url(#footer-glow)" />

      <g fill="#f3e8cf">
        <circle cx="170" cy="96" r="16" />
        <circle cx="178" cy="90" r="14" fill="#00356b" />
        <circle cx="330" cy="80" r="1.8" opacity="0.8" />
        <circle cx="470" cy="112" r="1.4" opacity="0.6" />
        <circle cx="1180" cy="84" r="1.8" opacity="0.8" />
        <circle cx="1390" cy="104" r="1.4" opacity="0.6" />
        <circle cx="1500" cy="74" r="1.8" opacity="0.7" />
      </g>

      <rect x="0" y="186" width="1600" height="100" fill="url(#footer-crenel)" opacity="0.85" />
      <g fill="#0b4a8a" opacity="0.85">
        <rect x="236" y="150" width="30" height="110" />
        <path d="M232 150 H270 L251 130 Z" />
        <rect x="1346" y="146" width="30" height="114" />
        <path d="M1342 146 H1380 L1361 126 Z" />
        <rect x="80" y="166" width="26" height="94" />
        <path d="M76 166 H110 L93 148 Z" />
      </g>

      <g fill="#d9cfb2">
        <rect x="318" y="206" width="70" height="56" />
        <path d="M312 206 C312 168 394 168 394 206 Z" />
        <rect x="350" y="158" width="2" height="12" />
        <rect x="430" y="216" width="52" height="46" />
        <path d="M424 216 C424 186 488 186 488 216 Z" />
      </g>
      <g fill="#00356b" opacity="0.5">
        <path d="M336 262 V234 a17 17 0 0 1 34 0 V262 Z" />
        <path d="M444 262 V238 a12 12 0 0 1 24 0 V262 Z" />
      </g>

      <path d="M588 262 L592 130 H648 L652 262 Z" fill="#f3e8cf" />
      <g clipPath="url(#footer-kalta-clip)">
        {[140, 164, 188, 212, 236].map((y) => (
          <g key={y}>
            <rect x="580" y={y} width="80" height="8" fill="#2b4d78" opacity="0.75" />
            <rect x="580" y={y + 12} width="80" height="3" fill="#d3ad59" />
          </g>
        ))}
      </g>
      <rect x="582" y="122" width="76" height="10" fill="#f3e8cf" />
      <rect x="586" y="126" width="68" height="2" fill="#d3ad59" />

      {/* Markaziy gumbazli bino */}
      <rect x="690" y="196" width="220" height="66" fill="#e6d8b5" />
      <path d="M738 196 C738 128 862 128 862 196 Z" fill="#f3e8cf" />
      <path d="M800 196 V132 M770 196 C772 160 782 144 800 134 M830 196 C828 160 818 144 800 134" stroke="#00356b" strokeWidth="1.2" fill="none" opacity="0.45" />
      <rect x="799" y="108" width="2" height="26" fill="#f3e8cf" />
      <circle cx="800" cy="106" r="3.5" fill="#d3ad59" />
      <rect x="770" y="160" width="60" height="102" fill="#f3e8cf" />
      <rect x="766" y="156" width="68" height="6" fill="#d3ad59" />
      <path d="M782 262 V206 a18 18 0 0 1 36 0 V262 Z" fill="#00356b" />
      <path d="M788 262 V208 a12 12 0 0 1 24 0 V262 Z" fill="none" stroke="#d3ad59" strokeWidth="1.5" />
      <g fill="#00356b" opacity="0.55">
        <path d="M710 262 V236 a10 10 0 0 1 20 0 V262 Z" />
        <path d="M740 262 V236 a10 10 0 0 1 20 0 V262 Z" />
        <path d="M840 262 V236 a10 10 0 0 1 20 0 V262 Z" />
        <path d="M870 262 V236 a10 10 0 0 1 20 0 V262 Z" />
      </g>

      <path d="M1000 262 L1004 96 H1020 L1024 262 Z" fill="#f3e8cf" />
      <g clipPath="url(#footer-islam-clip)">
        {[110, 132, 154, 176, 198, 220, 242].map((y) => (
          <g key={y}>
            <rect x="996" y={y} width="32" height="7" fill="#2b4d78" opacity="0.75" />
            <rect x="996" y={y + 10} width="32" height="2.5" fill="#d3ad59" />
          </g>
        ))}
      </g>
      <rect x="994" y="86" width="36" height="10" fill="#f3e8cf" />
      <rect x="997" y="90" width="30" height="2" fill="#d3ad59" />
      <path d="M998 86 a14 14 0 0 1 28 0 Z" fill="#f3e8cf" />
      <rect x="1011" y="60" width="2" height="14" fill="#f3e8cf" />
      <circle cx="1012" cy="58" r="2.6" fill="#d3ad59" />

      <rect x="1190" y="206" width="110" height="56" fill="#e6d8b5" />
      <rect x="1208" y="176" width="74" height="34" fill="#f3e8cf" />
      <path d="M1204 178 C1204 124 1286 124 1286 178 Z" fill="#4f79ad" />
      <path d="M1245 178 V132 M1222 178 C1224 152 1232 138 1245 130 M1268 178 C1266 152 1258 138 1245 130" stroke="#f3e8cf" strokeWidth="1.2" fill="none" opacity="0.6" />
      <rect x="1244" y="104" width="2" height="26" fill="#f3e8cf" />
      <circle cx="1245" cy="102" r="3.2" fill="#d3ad59" />
      <g fill="#00356b" opacity="0.55">
        <path d="M1232 262 V228 a13 13 0 0 1 26 0 V262 Z" />
      </g>

      <g fill="#d9cfb2">
        <rect x="1420" y="214" width="76" height="48" />
        <path d="M1414 214 C1414 182 1502 182 1502 214 Z" />
        <rect x="1457" y="168" width="2" height="14" />
      </g>

      <path
        d="M0 300 V262 C120 245 220 262 360 255 C520 247 640 268 800 262 C960 256 1100 244 1240 256 C1380 268 1500 250 1600 258 V320 H0 Z"
        fill="#f3e8cf"
      />
      <path
        d="M0 300 V262 C120 245 220 262 360 255 C520 247 640 268 800 262 C960 256 1100 244 1240 256 C1380 268 1500 250 1600 258 V320 H0 Z"
        fill="url(#footer-hatch)"
        opacity="0.18"
      />

      <path
        d="M0 320 V292 C200 270 380 298 600 288 C820 278 1000 302 1220 290 C1380 282 1500 292 1600 286 V320 Z"
        fill="#f8f0dc"
      />
      <path
        d="M0 320 V292 C200 270 380 298 600 288 C820 278 1000 302 1220 290 C1380 282 1500 292 1600 286 V320 Z"
        fill="url(#footer-hatch)"
        opacity="0.3"
      />

      {[
        [90, 300], [180, 286], [260, 304], [420, 292], [520, 306], [700, 296], [860, 308],
        [960, 292], [1320, 304], [1420, 296], [1520, 306], [1570, 292],
      ].map(([x, y]) => (
        <use key={`${x}-${y}`} href="#footer-tuft" x={x} y={y} />
      ))}

      {/* Ipak yo'li karvoni */}
      <use href="#footer-camel" transform="translate(1040 297) scale(0.8)" />
      <use href="#footer-camel" transform="translate(1112 295) scale(0.8)" />
      <use href="#footer-camel" transform="translate(1184 298) scale(0.8)" />
      <path d="M1100 274 Q1116 280 1132 273 M1172 272 Q1188 279 1204 274" stroke="#00356b" strokeWidth="1" fill="none" opacity="0.7" />
    </svg>
  </div>
)

const Footer = () => {
  const { t } = useTranslation()
  const address = t("footer.address")

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#00356b_0%,#003a75_100%)] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#d3ad59] to-transparent" />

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
            <a href="mailto:info@khivamuseum.uz" className="flex items-center gap-2.5 transition hover:text-[#d3ad59]">
              <Mail size={15} className="shrink-0 text-[#d3ad59]" />
              info@khivamuseum.uz
            </a>
            <a href="tel:+998556046343" className="flex items-center gap-2.5 transition hover:text-[#d3ad59]">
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-base text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#1f3a5c]"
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
            className="titleFont mt-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d3ad59] bg-[#d3ad59] px-5 py-2.5 text-sm font-semibold text-[#1f3a5c] transition-all duration-300 hover:bg-transparent hover:text-[#d3ad59]"
          >
            {t("footer.open_in_maps")}
          </a>
        </div>
      </div>

      <Landscape />

      <div className="bg-[#f8f0dc]">
        <div className="container flex items-center justify-between gap-4 py-4 max-sm:flex-col max-sm:text-center">
          <p className="textFont text-[16px] text-[#00356b]/80">
            {t("footer.copyright")}{" "}
            <a className="font-semibold text-yellow-300 hover:underline px-3 py-1.5 bg-[#00356b] rounded-lg" href="#">
              Limon.uz
            </a>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("footer.scroll_top_aria")}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-dashed border-[#00356b] text-[#00356b] transition-all hover:-translate-y-1 hover:bg-[#00356b] hover:text-[#f8f0dc]"
          >
            <Icon icon="bytesize:arrow-top" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
