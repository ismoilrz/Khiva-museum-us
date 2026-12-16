import { useEffect, useId, useState } from "react"
import { Eye, EyeOff, LoaderCircle, Mail, ShieldCheck, Ticket } from "lucide-react"
import Api from "../../api/api.service"
import { parseApiError, saveSession } from "../../utils/auth"

const RESEND_SECONDS = 60

const IMAGE = "https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg"

const BENEFITS = [
  { icon: Ticket, text: "Chiptani onlayn, navbatsiz xarid qiling" },
  { icon: Mail, text: "Elektron chipta emailingizga keladi" },
  { icon: ShieldCheck, text: "Hisobingiz email kodi bilan himoyalanadi" },
]

const Ornament = () => (
  <span className="flex items-center justify-center gap-3 text-[#d3ad59]" aria-hidden="true">
    <span className="h-px w-12 bg-[#d3ad59]/70" />
    <span className="text-sm">❖</span>
    <span className="h-px w-12 bg-[#d3ad59]/70" />
  </span>
)

export const AuthLayout = ({ title, subtitle, children }) => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f6f1e6] px-4 pb-16 pt-40 max-sm:pt-24">
    <svg className="pointer-events-none absolute inset-0 h-full w-full text-[#1f3a5c] opacity-[0.07]" aria-hidden="true">
      <defs>
        <pattern id="auth-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="20" y="20" width="32" height="32" />
            <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
            <circle cx="36" cy="36" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#auth-pattern)" />
    </svg>

    <div className="relative grid w-full max-w-[960px] overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-20px_rgba(31,58,92,0.45)] lg:grid-cols-[5fr_6fr]">
      <aside className="relative flex flex-col justify-between gap-10 overflow-hidden bg-[#1f3a5c] p-10 text-white max-lg:hidden">
        <img src={IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/85 via-[#1f3a5c]/80 to-[#0b1f38]/95" />

        <p className="titleFont relative text-xs font-semibold uppercase tracking-[0.35em] text-[#d3ad59]">Xiva muzeyi</p>

        <div className="relative">
          <h2 className="titleFont text-3xl font-semibold leading-snug">Tarix eshiklari siz uchun ochiq</h2>
          <ul className="mt-8 flex flex-col gap-4">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="textFont flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d3ad59]/50 bg-[#d3ad59]/15 text-[#d3ad59]">
                  <Icon size={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <Ornament />
        </div>
      </aside>

      <div className="flex flex-col justify-center p-10 max-sm:p-6">
        <div className="text-center">
          <Ornament />
          <h1 className="titleFont mt-3 text-3xl font-semibold text-[#1f3a5c] max-sm:text-2xl">{title}</h1>
          {subtitle && <p className="textFont mt-2 break-words text-sm text-[#1f3a5c]/60">{subtitle}</p>}
        </div>
        <div className="mt-7">{children}</div>
      </div>
    </div>
  </section>
)

export const Field = ({ label, error, icon: Icon, type = "text", ...props }) => {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const isPassword = type === "password"

  return (
    <div>
      <label htmlFor={id} className="titleFont text-sm font-semibold text-[#1f3a5c]">
        {label}
      </label>
      <div className="relative mt-1.5">
        {Icon && (
          <Icon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#b8913c]" />
        )}
        <input
          {...props}
          id={id}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          className={`textFont h-12 w-full rounded-xl border bg-[#f8f9fb] text-base text-[#1f3a5c] outline-none duration-200 focus:border-[#d3ad59] ${
            Icon ? "pl-11" : "pl-4"
          } ${isPassword ? "pr-12" : "pr-4"} ${error ? "border-red-500" : "border-[#1f3a5c]/12"}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Parolni yashirish" : "Parolni ko'rsatish"}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#1f3a5c]/50 hover:text-[#1f3a5c]"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className="textFont mt-1 block text-sm text-red-600">{error}</span>}
    </div>
  )
}

export const CodeInput = ({ value, onChange }) => (
  <label className="group relative block">
    <span className="sr-only">Tasdiqlash kodi</span>
    <span className="flex justify-center gap-2" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <span
          key={i}
          className={`titleFont flex h-14 w-12 items-center justify-center rounded-xl border text-2xl font-semibold text-[#1f3a5c] max-sm:w-10 ${
            i === Math.min(value.length, 5)
              ? "border-[#1f3a5c]/12 bg-[#f8f9fb] group-focus-within:border-[#d3ad59] group-focus-within:bg-white"
              : "border-[#1f3a5c]/12 bg-[#f8f9fb]"
          }`}
        >
          {value[i] || ""}
        </span>
      ))}
    </span>
    <input
      value={value}
      onChange={onChange}
      inputMode="numeric"
      autoComplete="one-time-code"
      autoFocus
      className="absolute inset-0 h-full w-full cursor-text opacity-0"
    />
  </label>
)

export const Alert = ({ children, success = false }) =>
  children ? (
    <p role="alert" className={`textFont rounded-xl px-4 py-3 text-sm ${success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
      {children}
    </p>
  ) : null

export const SubmitButton = ({ busy, disabled, children }) => (
  <button
    type="submit"
    disabled={busy || disabled}
    className="titleFont flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d3ad59] px-5 py-3.5 font-semibold text-[#1f3a5c] duration-300 hover:bg-[#2b4d78] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
  >
    {busy && <LoaderCircle size={18} className="animate-spin" />}
    {children}
  </button>
)

export const OtpStep = ({ profile, onSuccess }) => {
  const [otp, setOtp] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState({ text: "", success: false })
  const [seconds, setSeconds] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (seconds <= 0) return
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [seconds])

  const verify = async (e) => {
    e.preventDefault()
    if (busy || otp.length !== 6) return
    setBusy(true)
    setMessage({ text: "", success: false })
    try {
      const res = await Api.post("/verify-otp", { email: profile.email, otp })
      saveSession(res.data.token, profile)
      onSuccess()
    } catch (err) {
      setMessage({ text: parseApiError(err).general, success: false })
    } finally {
      setBusy(false)
    }
  }

  const resend = async () => {
    setBusy(true)
    setMessage({ text: "", success: false })
    try {
      await Api.post("/resend-otp", { email: profile.email })
      setSeconds(RESEND_SECONDS)
      setOtp("")
      setMessage({ text: "Kod qayta yuborildi", success: true })
    } catch (err) {
      setMessage({ text: parseApiError(err).general, success: false })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={verify} className="flex flex-col gap-4">
      <Alert success={message.success}>{message.text}</Alert>
      <CodeInput value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} />
      <SubmitButton busy={busy} disabled={otp.length !== 6}>
        Tasdiqlash
      </SubmitButton>
      <button
        type="button"
        onClick={resend}
        disabled={busy || seconds > 0}
        className="titleFont cursor-pointer text-sm font-semibold text-[#2b4d78] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {seconds > 0 ? `Qayta yuborish (${seconds} s)` : "Kodni qayta yuborish"}
      </button>
    </form>
  )
}