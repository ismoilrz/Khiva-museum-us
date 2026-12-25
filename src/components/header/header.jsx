import { useEffect, useState } from "react"
import { ChevronDown, Menu, Phone, RectangleGoggles, ShoppingBag, Ticket, X } from "lucide-react"
import { Icon } from "@iconify/react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Uzb from "../../assets/Uzb.webp"
import Rus from "../../assets/Rus.webp"
import Usa from "../../assets/Usa.jpg"
import Logo from "../../assets/logo.png"
import { MenuData } from "../../constants/menuData"
import UserMenu from "./UserMenu"

const LANGUAGES = [
  { code: "uz", flag: Uzb },
  { code: "ru", flag: Rus },
  { code: "en", flag: Usa },
]

const TOUR_PATH = "https://khiva360.nazzar.uz/"
const SHOP_PATH = "https://khivamuseumshop.uz/main/home" 
const SOCIALS = [
  { name: "YouTube", icon: "akar-icons:youtube-fill", href: "https://www.youtube.com/@khivamuseum.2025" },
  { name: "Instagram", icon: "ant-design:instagram-outlined", href: "https://www.instagram.com/khivamuseumuzb" },
  { name: "Email", icon: "carbon:email", href: "mailto:info@khivamuseum.uz" }, 
]

const externalProps = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})

const LanguageSwitcher = () => {
  const { i18n } = useTranslation()
  const current = (i18n.language || "uz").slice(0, 2)

  return (
    <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
      {LANGUAGES.map(({ code, flag }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          aria-pressed={current === code}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase leading-none duration-200 ${
            current === code ? "bg-[#d3ad59] text-[#1f3a5c]" : "text-white/80 hover:bg-white/15"
          }`}
        >
          <img className="h-3 w-4 rounded-[2px] object-cover" src={flag} alt="" />
          {code}
        </button>
      ))}
    </div>
  )
}

const LanguageMenu = () => {
  const { i18n } = useTranslation()
  const current = (i18n.language || "uz").slice(0, 2)

  return (
    <div className="group relative max-sm:hidden">
      <button type="button" className="flex h-11 cursor-pointer items-center gap-1 rounded-full px-3 text-[13px] font-bold uppercase text-[#0f2440] duration-200 hover:bg-[#0f2440]/6">
        {current}
        <ChevronDown size={14} className="duration-200 group-hover:rotate-180" />
      </button>
      <div className="invisible absolute right-0 top-full pt-3 opacity-0 duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="flex w-32 flex-col gap-1 rounded-2xl border border-[#0f2440]/10 bg-white p-1.5">
          {LANGUAGES.map(({ code, flag }) => (
            <button
              key={code}
              type="button"
              onClick={() => i18n.changeLanguage(code)}
              aria-pressed={current === code}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold uppercase text-[#0f2440] ${current === code ? "bg-[#d3ad59]/20" : "hover:bg-[#0f2440]/6"}`}
            >
              <img className="h-3 w-4 rounded-[2px] object-cover" src={flag} alt="" />
              {code}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

const navClass = (active) =>
  `flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium duration-300 2xl:px-4 ${
    active ? "bg-white text-[#0f2440] ring-1 ring-[#0f2440]/8" : "text-[#0f2440]/60 hover:text-[#0f2440]"
  }`

const iconButton = "flex h-11 w-11 items-center justify-center rounded-full text-[#0f2440] duration-200 hover:bg-[#0f2440]/6"

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useTranslation()
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false)
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen])

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className={`container duration-500 ${isScrolled ? "pt-2" : "pt-5 max-sm:pt-3"}`}>
        <div className="flex h-[72px] items-center justify-between gap-3 rounded-full border shadow-[2px_2px_16px_#0005] border-white/70 bg-white/85 pl-5 pr-3 ring-1 ring-[#0f2440]/6 backdrop-blur-xl max-sm:h-16 max-sm:pl-4 max-sm:pr-2">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img className="h-11 w-auto max-sm:h-9" src={Logo} alt="Khiva Museum" />
            <span className="titleFont flex flex-col leading-none text-[#0f2440]">
              <span className="text-lg font-bold">Khiva</span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9a772b]">Museum</span>
            </span>
          </Link>

          <nav className="flex items-center gap-0.5 rounded-full/5 p-1 max-xl:hidden">
            {MenuData.map((item) => {
              if (!item.param) {
                return (
                  <NavLink key={item.id} to={item.path} end={item.path === "/"} className={({ isActive }) => navClass(isActive)}>
                    {t(item.label)}
                  </NavLink>
                )
              }

              const groupActive = item.param.some((sub) => pathname.startsWith(sub.path))
              return (
                <div key={item.id} className="group relative">
                  <button type="button" className={`${navClass(groupActive)} cursor-pointer`}>
                    {t(item.label)}
                    <ChevronDown size={15} className="duration-200 group-hover:rotate-180 group-has-[:focus-visible]:rotate-180" />
                  </button>

                  <div className="invisible absolute left-1/2 top-[110%] -translate-x-1/2 translate-y-1 pt-4 opacity-0 duration-200 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex min-w-[210px] flex-col gap-0.5 rounded-xl border border-[#0f2440]/10 bg-white p-2">
                      {item.param.map((sub) => (
                        <NavLink
                          key={sub.pId}
                          to={sub.path}
                          className={({ isActive }) =>
                            `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium duration-150 ${
                              isActive ? "bg-[#d3ad59]/20 text-[#1f3a5c]" : "text-[#1f3a5c]/80 hover:bg-[#1f3a5c]/5"
                            }`
                          }
                        >
                          {t(sub.label)}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <Link to={TOUR_PATH} aria-label="Khiva 360°" title="Khiva 360°" className={`${iconButton} max-md:hidden`}>
              <RectangleGoggles size={19} />
            </Link>
            <LanguageMenu />
            <Link
              to="/tickets"
              className="flex h-11 items-center gap-2 rounded-full bg-[#0067c8] px-5 text-sm font-semibold text-white duration-300 hover:bg-[#d3ad59] hover:text-[#0f2440] max-sm:w-11 max-sm:justify-center max-sm:px-0"
              aria-label={t("buy_ticket")}
            >
              <span className="whitespace-nowrap max-sm:hidden">{t("buy_ticket")}</span>
              <Ticket size={18} />
            </Link>
            <UserMenu />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menyu"
              aria-expanded={mobileOpen}
              className={`${iconButton} cursor-pointer border border-[#0f2440]/12 hidden max-xl:flex`}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 ${mobileOpen ? "visible" : "invisible"} duration-300`}>
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#0b1f38]/70 duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute right-0 top-0 flex h-dvh w-[82%] max-w-[340px] flex-col bg-[#2f5688] text-white duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <LanguageSwitcher />
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Yopish" className="cursor-pointer p-1">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-3">
            {MenuData.map((item) => (
              <div key={item.id}>
                {item.param && (
                  <p className="px-3 pb-1 pt-4 text-[11px] uppercase tracking-[0.2em] text-[#d3ad59]">{t(item.label)}</p>
                )}
                {(item.param || [item]).map((link) => (
                  <NavLink
                    key={link.pId || link.id}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-[15px] font-medium ${
                        isActive ? "bg-[#d3ad59] text-[#2f5688]" : "hover:bg-white/10"
                      }`
                    }
                  >
                    {t(link.label)}
                  </NavLink>
                ))}
              </div>
            ))}

            <div className="mt-3 border-t border-white/10 pt-3">
              <Link
                to={TOUR_PATH}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium hover:bg-white/10"
              >
                <RectangleGoggles size={18} className="text-[#d3ad59]" />
                Khiva 360°
              </Link>
              <Link
                to={SHOP_PATH}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium hover:bg-white/10"
              >
                <ShoppingBag size={18} className="text-[#d3ad59]" />
                {t("museum_shop")}
              </Link>
            </div>
          </nav>

          <div className="shrink-0 border-t border-white/10 px-5 py-4">
            <a href="tel:+998556046343" className="flex items-center gap-2 text-sm">
              <Phone size={16} className="text-[#d3ad59]" />
              +998 55 604 63 43
            </a>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map(({ name, icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 duration-200 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-[#1f3a5c]"
                  {...externalProps(href)}
                >
                  <Icon icon={icon} height="18" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}

export default Header