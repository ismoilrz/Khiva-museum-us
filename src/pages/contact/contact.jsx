import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Api from "../../api/api.service"
import {
  CircleAlert,
  CircleCheck,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react"

const MESSAGE_MAX = 1000
const PHONE_DIGITS = 9 

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
}

const getErrorMessage = (err, t) => {
  const status = err.response?.status
  const data = err.response?.data

  if (status === 429) return t("contact_page.errors.rate_limit")
  if (!err.response) return t("contact_page.errors.network")

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map((e) => e.message).join(", ")
  }
  return data?.error || data?.message || t("contact_page.errors.default")
}

const formatPhone = (digits) => {
  const parts = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)]
  return parts.filter(Boolean).join(" ")
}

const normalizePhoneDigits = (raw) => {
  let digits = raw.replace(/\D/g, "")
  if (digits.length > PHONE_DIGITS && digits.startsWith("998")) digits = digits.slice(3)
  else if (digits.length > PHONE_DIGITS && digits.startsWith("0")) digits = digits.slice(1)
  return digits.slice(0, PHONE_DIGITS)
}

const inputWrap =
  "group flex items-center gap-3 rounded-2xl border border-[#1f3a5c]/15 bg-[#faf8f2] px-3 py-2.5 transition focus-within:border-[#d3ad59] focus-within:bg-white"

const iconBox =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2b4d78]/10 text-[#2b4d78] transition group-focus-within:bg-[#d3ad59] group-focus-within:text-white"

const inputCls =
  "textFont w-full bg-transparent text-[15px] text-[#1f3a5c] outline-none placeholder:text-[#1f3a5c]/40"

const labelCls =
  "titleFont mb-1.5 ml-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#2b4d78]/80"

const InfoRow = ({ icon: Icon, label, value, href }) => {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d3ad59]/40 bg-white/10 text-[#d3ad59]">
        <Icon size={20} />
      </span>
      <span className="min-w-0">
        <span className="textFont block text-xs uppercase tracking-[0.15em] text-white/55">{label}</span>
        <span className="titleFont mt-0.5 block break-words text-base font-medium text-white">{value}</span>
      </span>
    </>
  )

  return href ? (
    <a href={href} className="flex items-center gap-4 duration-200 hover:translate-x-1">
      {content}
    </a>
  ) : (
    <div className="flex items-center gap-4">{content}</div>
  )
}

const Contact = () => {
  const { t } = useTranslation()
  const [form, setForm] = useState(emptyForm)
  const [phone, setPhone] = useState("") 
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState(null) 

  const CONTACT_INFO = {
    address: t("contact_page.info.address"),
    phone: t("contact_page.info.phone"),
    email: t("contact_page.info.email"),
    hours: t("contact_page.info.hours"),
  }

  useEffect(() => {
    if (notice?.type !== "success") return
    const timer = setTimeout(() => setNotice(null), 5000)
    return () => clearTimeout(timer)
  }, [notice])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handlePhoneChange = (e) => {
    const raw = e.target.value
    let digits = normalizePhoneDigits(raw)

    if (raw.length < formatPhone(phone).length && digits === phone) {
      digits = digits.slice(0, -1)
    }
    setPhone(digits)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setNotice(null)

    if (phone.length !== PHONE_DIGITS) {
      setNotice({
        type: "error",
        text: t("contact_page.validation.phone_incomplete", { count: PHONE_DIGITS }),
      })
      return
    }

    setSending(true)

    try {
      const res = await Api.post("/contact", {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: `+998${phone}`,
        email: form.email.trim(),
        message: form.message.trim(),
      })
      setForm(emptyForm)
      setPhone("")
      setNotice({
        type: "success",
        text: res.data?.message || t("contact_page.success_default"),
      })
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err, t) })
    } finally {
      setSending(false)
    }
  }

  const phoneComplete = phone.length === PHONE_DIGITS

  return (
    <section className="bg-white">
      <div className="relative h-[420px] w-full overflow-hidden max-sm:h-[320px]">
        <img
          className="h-full w-full scale-105 object-cover blur-[3px]"
          src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"
          alt=""
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 px-4 pb-24 text-center text-white max-sm:pb-16">
          <span className="mb-3 text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("contact_page.banner.eyebrow")}</span>
          <h1 className="titleFont text-[44px] font-semibold text-shadow-[2px_2px_10px_#0006] max-sm:text-[30px]">
            {t("contact_page.banner.title")}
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
            <pattern id="contact-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="20" y="20" width="32" height="32" />
                <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
                <circle cx="36" cy="36" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#contact-pattern)" />
        </svg>

        <div className="container relative py-16 max-sm:py-10">
          <div className="mx-auto grid max-w-6xl grid-cols-5 overflow-hidden rounded-3xl border border-[#d3ad59]/40 bg-white shadow-[0_28px_70px_-30px_rgba(31,58,92,0.55)] max-lg:grid-cols-1">
            <aside className="relative col-span-2 overflow-hidden bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] p-10 text-white max-lg:order-2 max-sm:p-6">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full text-[#d3ad59] opacity-[0.12]"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="contact-aside-pattern" width="56" height="56" patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="15" y="15" width="26" height="26" />
                      <rect x="15" y="15" width="26" height="26" transform="rotate(45 28 28)" />
                    </g>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#contact-aside-pattern)" />
              </svg>

              <span className="pointer-events-none absolute -bottom-16 -right-12 select-none text-[220px] leading-none text-[#d3ad59]/10">
                ❖
              </span>

              <div className="relative">
                <span className="textFont text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("contact_page.aside.eyebrow")}</span>
                <h2 className="titleFont mt-2 text-3xl font-semibold leading-snug max-sm:text-2xl">
                  {t("contact_page.aside.title")}
                </h2>

                <span className="my-5 flex items-center gap-3 text-[#d3ad59]">
                  <span className="h-px w-14 bg-[#d3ad59]" />
                  <span className="text-xs">❖</span>
                </span>

                <p className="textFont max-w-sm text-[15px] leading-relaxed text-white/75">
                  {t("contact_page.aside.description")}
                </p>

                <div className="mt-9 flex flex-col gap-6">
                  <InfoRow icon={MapPin} label={t("contact_page.aside.address_label")} value={CONTACT_INFO.address} />
                  <InfoRow
                    icon={Phone}
                    label={t("contact_page.aside.phone_label")}
                    value={CONTACT_INFO.phone}
                    href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
                  />
                  <InfoRow
                    icon={Mail}
                    label={t("contact_page.aside.email_label")}
                    value={CONTACT_INFO.email}
                    href={`mailto:${CONTACT_INFO.email}`}
                  />
                  <InfoRow icon={Clock} label={t("contact_page.aside.hours_label")} value={CONTACT_INFO.hours} />
                </div>
              </div>
            </aside>

            <div className="col-span-3 p-10 max-lg:order-1 max-sm:p-6">
              <h3 className="titleFont text-2xl font-semibold text-[#2b4d78] max-sm:text-xl">{t("contact_page.form.title")}</h3>
              <p className="textFont mt-1 text-sm text-[#1f3a5c]/60">
                {t("contact_page.form.subtitle")}
              </p>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
                  <div>
                    <label className={labelCls}>{t("contact_page.form.first_name_label")}</label>
                    <div className={inputWrap}>
                      <span className={iconBox}>
                        <User size={17} />
                      </span>
                      <input
                        required
                        autoComplete="given-name"
                        placeholder={t("contact_page.form.first_name_placeholder")}
                        value={form.firstName}
                        onChange={set("firstName")}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>{t("contact_page.form.last_name_label")}</label>
                    <div className={inputWrap}>
                      <span className={iconBox}>
                        <User size={17} />
                      </span>
                      <input
                        required
                        autoComplete="family-name"
                        placeholder={t("contact_page.form.last_name_placeholder")}
                        value={form.lastName}
                        onChange={set("lastName")}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
                  <div>
                    <label className={labelCls}>{t("contact_page.form.phone_label")}</label>
                    <div className={inputWrap}>
                      <span className={iconBox}>
                        <Phone size={17} />
                      </span>
                      <span className="titleFont shrink-0 select-none text-[15px] font-semibold text-[#2b4d78]">
                        +998
                      </span>
                      <input
                        required
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder={t("contact_page.form.phone_placeholder")}
                        value={formatPhone(phone)}
                        onChange={handlePhoneChange}
                        className={inputCls}
                      />
                      {phoneComplete && <CircleCheck size={18} className="shrink-0 text-[#2fa564]" />}
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>{t("contact_page.form.email_label")}</label>
                    <div className={inputWrap}>
                      <span className={iconBox}>
                        <Mail size={17} />
                      </span>
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        placeholder={t("contact_page.form.email_placeholder")}
                        value={form.email}
                        onChange={set("email")}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>{t("contact_page.form.message_label")}</label>
                  <div className={`${inputWrap} items-start`}>
                    <span className={`${iconBox} mt-0.5`}>
                      <MessageSquare size={17} />
                    </span>
                    <textarea
                      required
                      rows={5}
                      maxLength={MESSAGE_MAX}
                      placeholder={t("contact_page.form.message_placeholder")}
                      value={form.message}
                      onChange={set("message")}
                      className={`${inputCls} resize-none py-1.5`}
                    />
                  </div>
                </div>

                {notice && (
                  <div
                    className={`textFont flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
                      notice.type === "success"
                        ? "border-[#2fa564]/40 bg-[#2fa564]/10 text-[#238a52]"
                        : "border-red-500/30 bg-red-500/10 text-red-600"
                    }`}
                  >
                    {notice.type === "success" ? (
                      <CircleCheck size={18} className="mt-0.5 shrink-0" />
                    ) : (
                      <CircleAlert size={18} className="mt-0.5 shrink-0" />
                    )}
                    <span>{notice.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="titleFont group relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#2b4d78] px-8 py-3.5 text-base font-semibold text-white duration-300 hover:bg-[#d3ad59] disabled:cursor-not-allowed disabled:opacity-60 max-sm:w-full"
                >
                  {sending ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Send size={18} className="duration-300 group-hover:translate-x-1" />
                  )}
                  {sending ? t("contact_page.form.sending") : t("contact_page.form.submit")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
