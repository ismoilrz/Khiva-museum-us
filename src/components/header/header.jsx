import { useEffect, useState } from "react"
import { ChevronDown, Menu, Phone, RectangleGoggles, ShoppingBag, X } from "lucide-react"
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
  { name: "YouTube", icon: "akar-icons:youtube-fill", href: "#" },
  { name: "Instagram", icon: "ant-design:instagram-outlined", href: "#" },
  { name: "Email", icon: "carbon:email", href: "#" }, 
]

const SOLID_PATHS = ["/login", "/register", "/profile"]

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

const navClass = (active) =>
  `relative flex items-center gap-1 whitespace-nowrap py-2 text-[15px] font-semibold duration-200 text-shadow-[1px_1px_6px_#0008] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[#d3ad59] after:duration-300 hover:text-[#e8c97f] hover:after:w-full max-xl:text-[13px] ${
    active ? "text-[#e8c97f] after:w-full" : "text-white after:w-0"
  }`

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const solid = SOLID_PATHS.includes(pathname.replace(/\/+$/, "").toLowerCase())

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
    const desktop = window.matchMedia("(min-width: 1024px)")
    const onResize = (e) => e.matches && setMobileOpen(false)
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    desktop.addEventListener("change", onResize)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", onResize)
    }
  }, [mobileOpen])

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      
      <div
        className={`overflow-hidden backdrop-blur-sm duration-300 max-sm:hidden ${solid ? "bg-[#1f3a5c]" : "bg-[#0b1f38]/60"} ${
          isScrolled ? "invisible max-h-0 opacity-0" : "max-h-10 border-b border-white/10 opacity-100"
        }`}
      >
        <div className="container flex h-10 items-center justify-between text-[13px] text-white/85">
          <div className="flex items-center gap-6">
            <Link to={TOUR_PATH} className="flex items-center gap-2 duration-200 hover:text-[#d3ad59]">
              <RectangleGoggles size={18} className="text-[#d3ad59]" />
              Khiva 360°
            </Link>
            <Link to={SHOP_PATH} className="duration-200 hover:text-[#d3ad59] max-md:hidden">
              {t("museum_shop")}
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 max-md:hidden">
              {SOCIALS.map(({ name, icon, href }) => (
                <a key={name} href={href} aria-label={name} className="duration-200 hover:text-[#d3ad59]" {...externalProps(href)}>
                  <Icon icon={icon} height="17" />
                </a>
              ))}
            </div>
            <a href="tel:+998556046343" className="flex items-center gap-1.5 duration-200 hover:text-[#d3ad59]">
              <Phone size={15} className="text-[#d3ad59]" />
              +998 55 604 63 43
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div
        className={`duration-300 ${isScrolled ? "py-2 shadow-lg" : "py-4 max-sm:py-3"} ${
          solid || isScrolled
            ? "bg-[#1f3a5c]/95 shadow-lg backdrop-blur-md"
            : "bg-gradient-to-b from-[#0b1f38]/70 to-transparent"
        }`}
      >
        <div className="container flex items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img
              className={`w-auto duration-300 max-sm:h-10 ${isScrolled ? "h-11" : "h-13"}`}
              src={Logo}
              alt="Khiva Museum"
            />
            <span className="titleFont flex flex-col leading-none text-white text-shadow-[1px_1px_6px_#0008]">
              <span className="text-xl font-bold max-xl:text-lg">Khiva</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d3ad59]">Museum</span>
            </span>
          </Link>

          <nav className="flex items-center gap-7 max-xl:gap-4 max-lg:hidden">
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

                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-1 pt-3 opacity-0 duration-200 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex min-w-[210px] flex-col gap-0.5 rounded-xl border-t-2 border-[#d3ad59] bg-white p-2 shadow-xl">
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

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/tickets"
              className="flex h-10 items-center gap-2 rounded-full bg-[#d3ad59] px-5 text-sm font-semibold text-[#1f3a5c] shadow-md duration-300 hover:bg-white max-xl:px-3.5 max-sm:w-10 max-sm:justify-center max-sm:px-0"
              aria-label={t("buy_ticket")}
            >
              <span className="whitespace-nowrap max-sm:hidden">{t("buy_ticket")}</span>
              <Icon height="20" icon="fluent:ticket-diagonal-28-regular" />
            </Link>
            <UserMenu />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menyu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 text-white lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 lg:hidden ${mobileOpen ? "visible" : "invisible"} duration-300`}>
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#0b1f38]/70 duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute right-0 top-0 flex h-dvh w-[82%] max-w-[340px] flex-col bg-[#1f3a5c] text-white shadow-2xl duration-300 ${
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
                        isActive ? "bg-[#d3ad59] text-[#1f3a5c]" : "hover:bg-white/10"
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