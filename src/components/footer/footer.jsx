import { Icon } from "@iconify/react"
import { MapPin, Phone, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"
import Logo from "../../assets/logo.png"

const pages = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/aboutmuseum", label: "Muzey haqida" },
  { to: "/collection", label: "Muzey kollektsiyasi" },
  { to: "/gallery", label: "Galereya" },
  { to: "/news", label: "Yangiliklar" },
  { to: "/announcements", label: "E'lonlar" },
  { to: "/contact", label: "Aloqa" },
]

const socials = [
  { icon: "akar-icons:instagram-fill", label: "Instagram", href: "#" },
  { icon: "akar-icons:facebook-fill", label: "Facebook", href: "#" },
  { icon: "akar-icons:telegram-fill", label: "Telegram", href: "#" },
  { icon: "akar-icons:youtube-fill", label: "YouTube", href: "#" },
]

const address = "Xorazm viloyati, Xiva, Boltaev ko'chasi, 41-uy"

const Title = ({ children }) => (
  <div className="mb-6">
    <h3 className="titleFont text-xl font-semibold text-white">{children}</h3>
    <span className="mt-2 block h-0.5 w-10 bg-[#d3ad59]" />
  </div>
)

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[#00356b] to-[#00356b] text-white">
      
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#d3ad59] to-transparent" />

      <div className="container grid grid-cols-4 gap-10 py-14 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:py-10">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img className="h-14 w-auto object-contain" src={Logo} alt="Xiva muzeyi" />
            <span className="titleFont text-xl font-semibold leading-tight">
              Xiva <span className="text-[#d3ad59]">muzeyi</span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Qadimiy Xiva tarixi, madaniyati va me'rosini asrab-avaylash hamda kelajak avlodlarga yetkazish maqsadida faoliyat yuritamiz.
          </p>
          <span className="mt-5 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-10 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
          </span>
        </div>

     
        <div>
          <Title>Foydali havolalar</Title>
          <nav className="flex flex-col gap-2.5">
            {pages.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="group flex w-fit items-center gap-1 text-white/80 transition-all duration-300 hover:translate-x-1 hover:text-[#d3ad59]"
              >
                {p.label}
              </Link>
            ))}
          </nav>
        </div>

        
        <div>
          <Title>Ijtimoiy tarmoqlar</Title>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#1f3a5c]"
              >
                <Icon icon={s.icon} />
              </a>
            ))}
          </div>
        </div>

      
        <div>
          <Title>Kontaktlar</Title>
          <div className="flex flex-col gap-4 text-sm text-white/80">
            <div className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-[#d3ad59]" />
              <p>{address}</p>
            </div>
            <a href="tel:+998556046343" className="flex items-center gap-3 transition hover:text-[#d3ad59]">
              <Phone size={18} className="shrink-0 text-[#d3ad59]" />
              +998 55 604 63 43
            </a>
            <a href="mailto:info@khivamuseum.uz" className="flex items-center gap-3 transition hover:text-[#d3ad59]">
              <Icon icon="carbon:email" width="20px" className="shrink-0 text-[#d3ad59]" />
              info@khivamuseum.uz
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 w-fit rounded-lg bg-[#d3ad59] px-5 py-2.5 font-semibold text-[#1f3a5c] transition-all hover:bg-white hover:shadow-lg"
            >
              Xaritada ochish
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex items-center justify-between gap-4 py-5 max-sm:flex-col max-sm:text-center">
          <p className="text-sm text-white/70">
            © 2026. Barcha huquqlar himoyalangan. Developed by{" "}
            <a className="font-medium text-[#d3ad59] hover:underline" href="#">
              Limon.uz
            </a>
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Tepaga"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-dashed border-[#d3ad59] text-[#d3ad59] transition-all hover:-translate-y-1 hover:bg-[#d3ad59] hover:text-[#1f3a5c]"
          >
            <Icon icon="bytesize:arrow-top" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer