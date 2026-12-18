import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate, useLocation } from "react-router-dom"
import { createPortal } from "react-dom"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"
import PurchaseModal, { getPendingTicket } from "./PurchaseModal"
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hourglass,
  Lock,
  LogIn,
  ShieldCheck,
  Ticket,
  UserPlus,
  Users,
  X,
} from "lucide-react"

const PAGE_SIZE = 6

const AUTH_KEYS = ["token", "accessToken", "access_token"]

const isLoggedIn = () => {
  try {
    return AUTH_KEYS.some((k) => Boolean(localStorage.getItem(k)))
  } catch {
    return false
  }
}

const NOTCH_Y = 236 
const NOTCH_R = 14 
const BORDER_W = 1.5 

const formatPrice = (price) => Number(price || 0).toLocaleString("ru-RU")

const formatDate = (dateString) => {
  if (!dateString) return ""
  const [year, month, day] = String(dateString).slice(0, 10).split("-")
  if (!year || !month || !day) return dateString
  return `${day}.${month}.${year}`
}

const getPages = (page, lastPage) => {
  const start = Math.max(1, Math.min(page - 2, lastPage - 4))
  const end = Math.min(lastPage, start + 4)
  const pages = []
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
}

const notchMask = (radius, centerY, offset = 0) => {
  const left = `radial-gradient(circle at ${-offset}px ${centerY}px, transparent ${radius}px, #000 ${radius + 0.5}px)`
  const right = `radial-gradient(circle at calc(100% + ${offset}px) ${centerY}px, transparent ${radius}px, #000 ${radius + 0.5}px)`
  return `${left}, ${right}`
}

const outerMaskStyle = {
  WebkitMaskImage: notchMask(NOTCH_R, NOTCH_Y),
  maskImage: notchMask(NOTCH_R, NOTCH_Y),
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
}

const innerMaskStyle = {
  WebkitMaskImage: notchMask(NOTCH_R + BORDER_W, NOTCH_Y - BORDER_W, BORDER_W),
  maskImage: notchMask(NOTCH_R + BORDER_W, NOTCH_Y - BORDER_W, BORDER_W),
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
  borderRadius: `calc(1rem - ${BORDER_W}px)`,
}

const pageBtn =
  "flex h-11 min-w-11 items-center justify-center rounded-full border border-[#1f3a5c]/15 bg-white px-3 text-sm font-semibold text-[#2b4d78] duration-200 hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#1f3a5c]/15 disabled:hover:bg-white disabled:hover:text-[#2b4d78]"

const Detail = ({ icon: Icon, label, value, wide = false }) => {
  if (!value) return null
  return (
    <div className={wide ? "col-span-2" : ""}>
      <span className="textFont flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#1f3a5c]/50">
        <Icon size={13} className="text-[#d3ad59]" />
        {label}
      </span>
      <span className="titleFont mt-1 block text-[14px] font-medium leading-snug text-[#1f3a5c]">{value}</span>
    </div>
  )
}

const TicketCard = ({ ticket, lang, onBuy, categoryLabel }) => {
  const { t } = useTranslation()
  const [rulesOpen, setRulesOpen] = useState(false)

  const title = ticket.title?.[lang] || ticket.title?.uz || ""
  const rules = ticket.rules?.[lang] || ticket.rules?.uz || ""
  const services = ticket.includedServices || []

  const validRange =
    ticket.validFrom || ticket.validTo ? `${formatDate(ticket.validFrom)} – ${formatDate(ticket.validTo)}` : ""

  return (
    <div
      className="group h-full w-full"
      style={{ filter: "drop-shadow(0 14px 16px rgba(31,58,92,0.16))" }}
    >
      <article
        className="flex h-full flex-col rounded-2xl bg-[#e3d2a8] duration-300 group-hover:bg-[#d3ad59]"
        style={{ ...outerMaskStyle, padding: BORDER_W }}
      >
        <div className="flex flex-1 flex-col overflow-hidden bg-white" style={innerMaskStyle}>
          <div
            className="relative flex shrink-0 flex-col overflow-hidden bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] text-white"
            style={{ height: NOTCH_Y - BORDER_W }}
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-[#d3ad59] opacity-[0.12]"
              aria-hidden="true"
            >
              <defs>
                <pattern id={`ticket-pattern-${ticket.id}`} width="56" height="56" patternUnits="userSpaceOnUse">
                  <g fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="15" y="15" width="26" height="26" />
                    <rect x="15" y="15" width="26" height="26" transform="rotate(45 28 28)" />
                  </g>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#ticket-pattern-${ticket.id})`} />
            </svg>

            <div className="relative flex h-11 shrink-0 items-center justify-between border-b border-white/10 px-6">
              <span className="titleFont text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d3ad59]">
                {t("tickets_page.card.museum_label")}
              </span>
              <span className="titleFont flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                <span className="text-[#d3ad59]">❖</span> {t("tickets_page.card.ticket_badge")}
              </span>
            </div>

            <div className="relative flex flex-1 flex-col px-6 pb-5 pt-5">
              <span className="titleFont w-fit rounded-full bg-[#d3ad59] px-3 py-1 text-xs font-semibold text-[#1f3a5c]">
                {categoryLabel(ticket.category)}
              </span>

              <h3 className="titleFont mt-3 line-clamp-2 h-[3.4rem] text-xl font-semibold leading-snug">{title}</h3>

              <p className="titleFont mt-auto flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold leading-none text-[#d3ad59]">{formatPrice(ticket.price)}</span>
                <span className="textFont text-sm text-white/70">{t("tickets_page.card.currency")}</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 mx-8 -mt-px h-0 border-t-2 border-dashed border-[#d3ad59]/70" />

          <div className="flex flex-1 flex-col gap-4 px-6 pb-6 pt-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <Detail
                icon={Users}
                label={t("tickets_page.card.person_count_label")}
                value={ticket.personCount ? t("tickets_page.card.person_count_value", { count: ticket.personCount }) : ""}
              />
              <Detail
                icon={Hourglass}
                label={t("tickets_page.card.valid_days_label")}
                value={ticket.validDays ? t("tickets_page.card.valid_days_value", { days: ticket.validDays }) : ""}
              />
              <Detail icon={Clock} label={t("tickets_page.card.visiting_hours_label")} value={ticket.visitingHours} />
              <Detail icon={ShieldCheck} label={t("tickets_page.card.age_restriction_label")} value={ticket.ageRestriction} />
              <Detail icon={Ticket} label={t("tickets_page.card.valid_range_label")} value={validRange} wide />
            </div>

            {services.length > 0 && (
              <div className="border-t border-[#1f3a5c]/10 pt-4">
                <p className="textFont mb-2.5 text-[10.5px] uppercase tracking-[0.14em] text-[#1f3a5c]/50">
                  {t("tickets_page.card.included_services")}
                </p>
                <ul className="flex flex-col gap-2">
                  {services.map((s, i) => (
                    <li key={i} className="textFont flex items-start gap-2.5 text-[14px] leading-snug text-[#1f3a5c]/80">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d3ad59]/20 text-[#b8913c]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {rules && (
              <div className="border-t border-[#1f3a5c]/10 pt-3">
                <button
                  type="button"
                  onClick={() => setRulesOpen((v) => !v)}
                  aria-expanded={rulesOpen}
                  className="titleFont flex w-full cursor-pointer items-center justify-between text-[14px] font-semibold text-[#2b4d78] duration-200 hover:text-[#b8913c]"
                >
                  {t("tickets_page.card.rules")}
                  <ChevronDown size={18} className={`duration-300 ${rulesOpen ? "rotate-180" : ""}`} />
                </button>

                {rulesOpen && (
                  <div
                    className="textFont mt-3 space-y-2 text-[14px] leading-relaxed text-[#1f3a5c]/70 [&_p]:m-0 [&_ul]:list-disc [&_ul]:pl-5"
                    dangerouslySetInnerHTML={{ __html: rules }}
                  />
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => onBuy(ticket)}
              className="titleFont mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d3ad59] px-5 py-3 text-base font-semibold text-[#1f3a5c] duration-300 hover:bg-[#2b4d78] hover:text-white"
            >
              <Ticket size={18} />
              {t("tickets_page.card.buy")}
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}

const AuthRequiredModal = ({ onClose, onLogin, onRegister }) => {
  const { t } = useTranslation()

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1f38]/60 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t("tickets_page.auth_modal.close_aria", "Yopish")}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/80 duration-200 hover:bg-white/15 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] px-6 pb-7 pt-9 text-center text-white">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d3ad59] bg-[#d3ad59]/15 text-[#d3ad59]">
            <Lock size={28} />
          </span>
          <h3 className="titleFont mt-4 text-2xl font-semibold leading-snug max-sm:text-xl">
            {t("tickets_page.auth_modal.title", "Chipta xarid qilish uchun")}
          </h3>
          <span className="mt-3 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-10 bg-[#d3ad59]" />
            <span className="text-xs">❖</span>
            <span className="h-px w-10 bg-[#d3ad59]" />
          </span>
        </div>

        <div className="px-6 pb-6 pt-6">
          <p className="textFont text-center text-[15px] leading-relaxed text-[#1f3a5c]/75">
            {t(
              "tickets_page.auth_modal.text",
              "Chipta xarid qilish uchun ro'yxatdan o'ting yoki hisobingizga kiring."
            )}
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onLogin}
              className="titleFont flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d3ad59] px-5 py-3 text-base font-semibold text-[#1f3a5c] duration-300 hover:bg-[#2b4d78] hover:text-white"
            >
              <LogIn size={18} />
              {t("tickets_page.auth_modal.login", "Hisobga kirish")}
            </button>
            <button
              type="button"
              onClick={onRegister}
              className="titleFont flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#2b4d78] bg-white px-5 py-3 text-base font-semibold text-[#2b4d78] duration-300 hover:bg-[#2b4d78] hover:text-white"
            >
              <UserPlus size={18} />
              {t("tickets_page.auth_modal.register", "Ro'yxatdan o'tish")}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

const Tickets = () => {
  const [data, setData] = useState([])
  const [meta, setMeta] = useState({ lastPage: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [category, setCategory] = useState("")
  const [page, setPage] = useState(1)
  const listRef = useRef(null)

  const { t, i18n } = useTranslation()
  const currentLang = i18n.language || "uz"
  const navigate = useNavigate()
  const location = useLocation()

  const CATEGORIES = [
    { value: "", label: t("tickets_page.categories.all") },
    { value: "ADULT", label: t("tickets_page.categories.ADULT") },
    { value: "CHILD", label: t("tickets_page.categories.CHILD") },
    { value: "STUDENT", label: t("tickets_page.categories.STUDENT") },
    { value: "FAMILY", label: t("tickets_page.categories.FAMILY") },
    { value: "PENSIONER", label: t("tickets_page.categories.PENSIONER") },
    { value: "FOREIGNER", label: t("tickets_page.categories.FOREIGNER") },
    { value: "VIP", label: t("tickets_page.categories.VIP") },
  ]

  const categoryLabel = (value) => CATEGORIES.find((c) => c.value === value)?.label || value

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = { page, limit: PAGE_SIZE }
        if (category) params.category = category

        const res = await Api.get("/tickets", { params })
        if (cancelled) return

        setData(res.data?.data || [])
        setMeta(res.data?.meta || { lastPage: 1 })
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : t("tickets_page.error"))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchData()
    return () => {
      cancelled = true
    }
  }, [page, category])

  const lastPage = Math.max(1, meta?.lastPage || 1)

  const changeCategory = (value) => {
    if (value === category) return
    setCategory(value)
    setPage(1)
  }

  const goTo = (p) => {
    if (p < 1 || p > lastPage || p === page) return
    setPage(p)
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const [selected, setSelected] = useState(() => (isLoggedIn() ? getPendingTicket() : null))

  const [authModal, setAuthModal] = useState(false)

  const handleBuy = (ticket) => {
    if (!isLoggedIn()) {
      setAuthModal(true)
      return
    }
    setSelected(ticket)
  }

  const goAuth = (path) => navigate(path, { state: { from: location.pathname } })

  return (
    <section className="bg-white">
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img
          className="h-full w-full scale-105 object-cover blur-[3px]"
          src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"
          alt=""
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("tickets_page.banner.eyebrow")}</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">
            {t("tickets_page.banner.title")}
          </h1>
          <span className="mt-4 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
        </div>
      </div>

      <div className="relative bg-white">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#1f3a5c] opacity-[0.06]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="tickets-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="20" y="20" width="32" height="32" />
                <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
                <circle cx="36" cy="36" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tickets-pattern)" />
        </svg>

        <div ref={listRef} className="container relative scroll-mt-6 py-16 max-sm:py-10">
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3 max-sm:mb-8 max-sm:gap-2">
            {CATEGORIES.map((c) => {
              const active = c.value === category
              return (
                <button
                  key={c.value || "all"}
                  type="button"
                  onClick={() => changeCategory(c.value)}
                  className={`titleFont cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold duration-200 max-sm:px-4 max-sm:py-2 ${
                    active
                      ? "border-[#2b4d78] bg-[#2b4d78] text-white"
                      : "border-[#1f3a5c]/15 bg-white text-[#2b4d78] hover:border-[#d3ad59] hover:bg-[#d3ad59] hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              )
            })}
          </div>

          {loading ? (
            <div className="flex min-h-[40vh] items-center justify-center">
              <Loading />
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-16">
              <p className="rounded-xl border border-[#d3ad59]/40 bg-[#d3ad59]/10 px-6 py-4 text-[#1f3a5c]">{error}</p>
            </div>
          ) : data.length === 0 ? (
            <p className="textFont py-20 text-center text-[#1f3a5c]/60">{t("tickets_page.empty")}</p>
          ) : (
            <>
              <div
                className={`flex flex-wrap gap-8 max-sm:mx-auto max-sm:max-w-[400px] max-sm:gap-7 ${
                  data.length < 4 ? "justify-center" : "justify-start"
                }`}
              >
                {data.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="flex w-[calc((100%-4rem)/3)] max-lg:w-[calc((100%-2rem)/2)] max-sm:w-full"
                  >
                    <TicketCard ticket={ticket} lang={currentLang} onBuy={handleBuy} categoryLabel={categoryLabel} />
                  </div>
                ))}
              </div>

              {lastPage > 1 && (
                <div className="mt-16 flex flex-col items-center gap-4 max-sm:mt-12">
                  <span className="flex items-center gap-3 text-[#d3ad59]">
                    <span className="h-px w-12 bg-[#d3ad59]" />
                    <span className="text-sm">❖</span>
                    <span className="h-px w-12 bg-[#d3ad59]" />
                  </span>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      className={pageBtn}
                      disabled={page <= 1}
                      onClick={() => goTo(page - 1)}
                      aria-label={t("tickets_page.prev_aria")}
                    >
                      <ChevronLeft size={18} />
                    </button>

                    {getPages(page, lastPage).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goTo(p)}
                        className={
                          p === page
                            ? "flex h-11 min-w-11 items-center justify-center rounded-full bg-[#2b4d78] px-3 text-sm font-semibold text-white"
                            : pageBtn
                        }
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      type="button"
                      className={pageBtn}
                      disabled={page >= lastPage}
                      onClick={() => goTo(page + 1)}
                      aria-label={t("tickets_page.next_aria")}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  <p className="titleFont text-sm text-[#2b4d78]/70">
                    {page} / {lastPage}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {authModal && (
        <AuthRequiredModal
          onClose={() => setAuthModal(false)}
          onLogin={() => goAuth("/login")}
          onRegister={() => goAuth("/register")}
        />
      )}

      {selected && (
        <PurchaseModal
          key={selected.id}
          ticket={selected}
          lang={currentLang}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}

export default Tickets