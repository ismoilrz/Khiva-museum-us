import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import {
  Camera, ChevronLeft, ChevronRight, KeyRound, LoaderCircle, Lock, LogOut, Mail, Maximize2,
  Settings as SettingsIcon, Ticket, Trash2, User, X,
} from "lucide-react"
import Api from "../../api/api.service"
import { authConfig, logout, parseApiError, setUser, useAuth } from "../../utils/auth"
import { Alert, CodeInput, Field, SubmitButton } from "../auth/AuthParts"
import { LogoutModal } from "../../components/header/UserMenu"


const LIMIT = 5

const formatPrice = (value) => Number(value || 0).toLocaleString("ru-RU")
const formatDate = (value) => (value ? String(value).slice(0, 10).split("-").reverse().join(".") : "—")

const today = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const getStatus = (order, t) => {
  if (order.usedAt) return { label: t("profile_page.tickets.status.used"), style: "bg-slate-100 text-slate-600" }
  if (order.status === "CONFIRMED") {
    if (order.validUntil && String(order.validUntil).slice(0, 10) < today()) {
      return { label: t("profile_page.tickets.status.expired"), style: "bg-red-50 text-red-600" }
    }
    return { label: t("profile_page.tickets.status.confirmed"), style: "bg-green-50 text-green-700" }
  }
  if (order.status === "PENDING") return { label: t("profile_page.tickets.status.pending"), style: "bg-amber-50 text-amber-700" }
  if (order.status === "CANCELLED") return { label: t("profile_page.tickets.status.cancelled"), style: "bg-red-50 text-red-600" }
  return { label: order.status, style: "bg-slate-100 text-slate-600" }
}

// Bir dona chipta narxi: backend yuborgan maydon bo'lsa o'shani, bo'lmasa umumiy narxni songa bo'lib olamiz
const getUnitPrice = (order) => {
  const direct = order.ticketPrice ?? order.unitPrice ?? order.price ?? order.ticket?.price
  if (direct !== undefined && direct !== null) return Number(direct)
  const qty = Number(order.quantity) || 1
  return Number(order.totalPrice || 0) / qty
}

const Info = ({ label, value }) => (
  <div>
    <dt className="textFont text-[10.5px] uppercase tracking-[0.14em] text-[#1f3a5c]/45">{label}</dt>
    <dd className="titleFont mt-0.5 text-sm font-semibold text-[#1f3a5c]">{value}</dd>
  </div>
)

const OrderCard = ({ order }) => {
  const { t } = useTranslation()
  const status = getStatus(order, t)
  const [day, month, year] = formatDate(order.visitDate).split(".")

  return (
    <article className="flex overflow-hidden rounded-2xl bg-white shadow-[0_14px_30px_-18px_rgba(31,58,92,0.45)] max-sm:flex-col">
      <div className="flex w-40 shrink-0 flex-col items-center justify-center bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] p-5 text-white max-sm:w-full">
        <span className="textFont text-[10px] uppercase tracking-[0.2em] text-white/60">
          {t("profile_page.tickets.visit_label")}
        </span>
        <span className="titleFont text-4xl font-semibold text-[#d3ad59]">{day}</span>
        <span className="titleFont text-sm">{year ? `${month}.${year}` : ""}</span>
      </div>

      <div className="min-w-0 flex-1 border-l-2 border-dashed border-[#d3ad59]/60 p-5 max-sm:border-l-0 max-sm:border-t-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="titleFont text-lg font-semibold tracking-wide text-[#1f3a5c]">{order.ticketNumber}</p>
          <span className={`titleFont rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}>{status.label}</span>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-4 max-sm:grid-cols-2">
          <Info label={t("profile_page.tickets.quantity_label")} value={t("profile_page.tickets.quantity_value", { count: order.quantity })} />
          <Info label={t("profile_page.tickets.total_persons_label")} value={order.totalPersons} />
          <Info label={t("profile_page.tickets.valid_until_label")} value={formatDate(order.validUntil)} />
        </dl>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#1f3a5c]/10 pt-3">
          <p className="textFont text-xs text-[#1f3a5c]/50">
            {order.customerName} · {t("profile_page.tickets.purchased_at", { date: formatDate(order.createdAt) })}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="titleFont rounded-full px-3 py-1 text-xs font-semibold text-[#fff] bg-[#1f3a5c]">
              {t("profile_page.tickets.unit_price_label")}: {formatPrice(getUnitPrice(order))} {t("profile_page.tickets.currency")}
            </span>
            <span className="titleFont rounded-full bg-[#d3ad59]/70 px-3 py-1 text-xs font-bold text-[#000]">
              {t("profile_page.tickets.total_label")}: {formatPrice(order.totalPrice)} {t("profile_page.tickets.currency")}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

const pageButton =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1f3a5c]/15 bg-white text-[#2b4d78] hover:bg-[#d3ad59] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"

const MyTickets = () => {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [reload, setReload] = useState(0)
  const [state, setState] = useState({ loading: true, orders: [], meta: {}, error: "" })

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: "" }))

    Api.get("/tickets/my/orders", authConfig({ params: { page, limit: LIMIT } }))
      .then((res) => {
        if (!cancelled) setState({ loading: false, orders: res.data?.data || [], meta: res.data?.meta || {}, error: "" })
      })
      .catch((err) => {
        if (cancelled) return
        if (err?.response?.status === 401) return logout()
        setState({ loading: false, orders: [], meta: {}, error: parseApiError(err).general })
      })

    return () => {
      cancelled = true
    }
  }, [page, reload])

  const { loading, orders, meta, error } = state
  const lastPage = meta.lastPage || 1

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-[#d3ad59]">
        <LoaderCircle size={36} className="animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3">
        <Alert>{error}</Alert>
        <button type="button" onClick={() => setReload((n) => n + 1)} className="titleFont cursor-pointer font-semibold text-[#2b4d78] underline">
          {t("profile_page.tickets.retry")}
        </button>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-[#d3ad59]/50 bg-white/70 px-6 py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d3ad59]/20 text-[#b8913c]">
          <Ticket size={28} />
        </span>
        <h2 className="titleFont mt-4 text-xl font-semibold text-[#1f3a5c]">{t("profile_page.tickets.empty_title")}</h2>
        <p className="textFont mt-1 text-sm text-[#1f3a5c]/60">{t("profile_page.tickets.empty_subtitle")}</p>
        <Link to="/tickets" className="titleFont mt-6 inline-block rounded-full bg-[#d3ad59] px-7 py-3 font-semibold text-[#1f3a5c] hover:bg-[#2b4d78] hover:text-white">
          {t("profile_page.tickets.buy_ticket")}
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="textFont text-sm text-[#1f3a5c]/60">
        {t("profile_page.tickets.total_orders", { count: meta.total ?? orders.length })}
      </p>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}

      {lastPage > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            className={pageButton}
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            aria-label={t("profile_page.tickets.prev_aria")}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="titleFont text-sm font-semibold text-[#1f3a5c]">
            {page} / {lastPage}
          </span>
          <button
            type="button"
            className={pageButton}
            disabled={page >= lastPage}
            onClick={() => setPage(page + 1)}
            aria-label={t("profile_page.tickets.next_aria")}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}

const EMPTY = { text: "", success: false }
const RESEND_SECONDS = 60

const useRequest = () => {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const run = async (request, successText) => {
    if (busy) return false
    setBusy(true)
    setMessage(EMPTY)
    setErrors({})
    try {
      await request()
      setMessage({ text: successText, success: true })
      return true
    } catch (err) {
      if (err?.response?.status === 401) logout()
      else {
        const { fields, general } = parseApiError(err)
        setErrors(fields)
        setMessage({ text: general, success: false })
      }
      return false
    } finally {
      setBusy(false)
    }
  }

  return { busy, message, errors, run, setMessage }
}

const Card = ({ icon: Icon, title, text, children, wide = false }) => (
  <div className={`rounded-2xl bg-white p-6 shadow-[0_14px_30px_-18px_rgba(31,58,92,0.45)] ${wide ? "lg:col-span-2" : ""}`}>
    <div className="mb-5 flex items-center gap-3 border-b border-[#1f3a5c]/10 pb-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d3ad59]/20 text-[#b8913c]">
        <Icon size={20} />
      </span>
      <div>
        <h2 className="titleFont text-lg font-semibold text-[#1f3a5c]">{title}</h2>
        <p className="textFont text-xs text-[#1f3a5c]/55">{text}</p>
      </div>
    </div>
    {children}
  </div>
)

const NameForm = ({ user }) => {
  const { t } = useTranslation()
  const [form, setForm] = useState({ firstName: user.firstName, lastName: user.lastName })
  const { busy, message, errors, run } = useRequest()

  useEffect(() => setForm({ firstName: user.firstName, lastName: user.lastName }), [user.firstName, user.lastName])

  const data = { firstName: form.firstName.trim(), lastName: form.lastName.trim() }
  const unchanged = data.firstName === user.firstName && data.lastName === user.lastName

  const submit = (e) => {
    e.preventDefault()
    run(async () => {
      const res = await Api.patch("/profile", data, authConfig())
      setUser(res.data.user)
    }, t("profile_page.settings.name_card.saved_success"))
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <Alert success={message.success}>{message.text}</Alert>
      <Field
        label={t("profile_page.settings.name_card.first_name_label")}
        icon={User}
        value={form.firstName}
        error={errors.firstName}
        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        required
      />
      <Field
        label={t("profile_page.settings.name_card.last_name_label")}
        icon={User}
        value={form.lastName}
        error={errors.lastName}
        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
        required
      />
      <SubmitButton busy={busy} disabled={unchanged || !data.firstName || !data.lastName}>
        {t("profile_page.settings.name_card.save")}
      </SubmitButton>
    </form>
  )
}

const EmailForm = ({ user }) => {
  const { t } = useTranslation()
  const [email, setEmail] = useState("")
  const [sentTo, setSentTo] = useState("")
  const [otp, setOtp] = useState("")
  const [seconds, setSeconds] = useState(0)
  const { busy, message, errors, run, setMessage } = useRequest()

  useEffect(() => {
    if (seconds <= 0) return
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [seconds])

  const sendCode = async (target) => {
    const ok = await run(
      () => Api.post("/profile/email/request", { email: target }, authConfig()),
      t("profile_page.settings.email_card.code_sent_success"),
    )
    if (ok) {
      setSentTo(target)
      setOtp("")
      setSeconds(RESEND_SECONDS)
    }
  }

  const request = (e) => {
    e.preventDefault()
    const target = email.trim()
    if (target.toLowerCase() === user.email.toLowerCase()) {
      return setMessage({ text: t("profile_page.settings.email_card.same_email_error"), success: false })
    }
    sendCode(target)
  }

  const confirm = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) return
    const ok = await run(async () => {
      const res = await Api.post("/profile/email/confirm", { otp }, authConfig())
      setUser(res.data.user)
    }, t("profile_page.settings.email_card.changed_success"))
    if (ok) {
      setSentTo("")
      setEmail("")
      setOtp("")
    }
  }

  if (sentTo) {
    return (
      <form onSubmit={confirm} className="flex flex-col gap-4">
        <Alert success={message.success}>{message.text}</Alert>
        <p className="textFont break-all text-center text-sm text-[#1f3a5c]/70">
          {t("profile_page.settings.email_card.enter_code_prompt", { email: sentTo })}
        </p>
        <CodeInput value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} />
        <SubmitButton busy={busy} disabled={otp.length !== 6}>
          {t("profile_page.settings.email_card.verify")}
        </SubmitButton>
        <div className="titleFont flex justify-between text-sm font-semibold text-[#2b4d78]">
          <button type="button" disabled={busy} onClick={() => { setSentTo(""); setMessage(EMPTY) }} className="cursor-pointer">
            {t("profile_page.settings.email_card.cancel")}
          </button>
          <button type="button" disabled={busy || seconds > 0} onClick={() => sendCode(sentTo)} className="cursor-pointer disabled:opacity-50">
            {seconds > 0
              ? t("profile_page.settings.email_card.resend_wait", { seconds })
              : t("profile_page.settings.email_card.resend")}
          </button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={request} className="flex flex-col gap-4">
      <Alert success={message.success}>{message.text}</Alert>
      <Field label={t("profile_page.settings.email_card.current_email_label")} icon={Mail} value={user.email} readOnly disabled />
      <Field label={t("profile_page.settings.email_card.new_email_label")} type="email" icon={Mail} value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} required />
      <SubmitButton busy={busy}>{t("profile_page.settings.email_card.send_code")}</SubmitButton>
    </form>
  )
}

const PasswordForm = () => {
  const { t } = useTranslation()
  const initial = { oldPassword: "", newPassword: "", repeat: "" }
  const [form, setForm] = useState(initial)
  const { busy, message, errors, run, setMessage } = useRequest()
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (form.newPassword !== form.repeat) {
      return setMessage({ text: t("profile_page.settings.password_card.mismatch_error"), success: false })
    }
    const { oldPassword, newPassword } = form
    const ok = await run(
      () => Api.patch("/profile/password", { oldPassword, newPassword }, authConfig()),
      t("profile_page.settings.password_card.changed_success"),
    )
    if (ok) setForm(initial)
  }

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
      {message.text && (
        <div className="md:col-span-3">
          <Alert success={message.success}>{message.text}</Alert>
        </div>
      )}
      <Field label={t("profile_page.settings.password_card.old_password_label")} type="password" name="oldPassword" icon={Lock} value={form.oldPassword} error={errors.oldPassword} onChange={change} autoComplete="current-password" required />
      <Field label={t("profile_page.settings.password_card.new_password_label")} type="password" name="newPassword" icon={Lock} value={form.newPassword} error={errors.newPassword} onChange={change} autoComplete="new-password" minLength={6} required />
      <Field label={t("profile_page.settings.password_card.repeat_password_label")} type="password" name="repeat" icon={Lock} value={form.repeat} onChange={change} autoComplete="new-password" minLength={6} required />
      <div className="md:col-span-3 md:ml-auto md:w-64">
        <SubmitButton busy={busy}>{t("profile_page.settings.password_card.submit")}</SubmitButton>
      </div>
    </form>
  )
}

const Settings = ({ user }) => {
  const { t } = useTranslation()

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card icon={User} title={t("profile_page.settings.name_card.title")} text={t("profile_page.settings.name_card.subtitle")}>
        <NameForm user={user} />
      </Card>
      <Card icon={Mail} title={t("profile_page.settings.email_card.title")} text={t("profile_page.settings.email_card.subtitle")}>
        <EmailForm user={user} />
      </Card>
      <Card icon={KeyRound} title={t("profile_page.settings.password_card.title")} text={t("profile_page.settings.password_card.subtitle")} wide>
        <PasswordForm />
      </Card>
    </div>
  )
}

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"]
const MAX_SIZE = 10 * 1024 * 1024

const AvatarModal = ({ user, initials, onClose }) => {
  const { t } = useTranslation()
  const dialogRef = useRef(null)
  const fileRef = useRef(null)
  const [busy, setBusy] = useState("") 
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState({ text: "", success: false })
  const [brokenImage, setBrokenImage] = useState("")
  const hasAvatar = user.avatar && user.avatar !== brokenImage

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
      dialog.close()
    }
  }, [])

  const close = () => {
    if (!busy) onClose()
  }

  const send = async (type, request, successText) => {
    setBusy(type)
    setMessage({ text: "", success: false })
    try {
      const res = await request()
      setUser(res.data.user)
      setConfirming(false)
      setMessage({ text: successText, success: true })
    } catch (err) {
      if (err?.response?.status === 401) return logout()
      setMessage({ text: parseApiError(err).general, success: false })
    } finally {
      setBusy("")
    }
  }

  const upload = (e) => {
    const file = e.target.files?.[0]
    e.target.value = "" 
    if (!file) return
    if (!IMAGE_TYPES.includes(file.type)) {
      return setMessage({ text: t("profile_page.avatar_modal.invalid_type"), success: false })
    }
    if (file.size > MAX_SIZE) {
      return setMessage({ text: t("profile_page.avatar_modal.max_size"), success: false })
    }

    const body = new FormData()
    body.append("file", file)
    send(
      "upload",
      () => Api.put("/profile/avatar", body, authConfig({ headers: { "Content-Type": "multipart/form-data" } })),
      t("profile_page.avatar_modal.uploaded_success"),
    )
  }

  const remove = () =>
    send("delete", () => Api.delete("/profile/avatar", authConfig()), t("profile_page.avatar_modal.deleted_success"))

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("profile_page.avatar_modal.title")}
      onCancel={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return
        e.preventDefault()
        close()
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-2rem)] max-w-[420px] overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-[#0b1f38]/85 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] px-6 py-4 text-white">
        <h2 className="titleFont text-lg font-semibold">{t("profile_page.avatar_modal.title")}</h2>
        <button
          type="button"
          onClick={close}
          disabled={Boolean(busy)}
          aria-label={t("profile_page.avatar_modal.close_aria")}
          className="cursor-pointer rounded-full p-1.5 hover:bg-white/15 disabled:opacity-40"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex flex-col gap-5 p-6">
        <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl bg-[#f6f1e6]">
          {hasAvatar ? (
            <img
              src={user.avatar}
              alt={t("profile_page.avatar_modal.image_alt")}
              onError={() => setBrokenImage(user.avatar)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="titleFont flex h-full w-full items-center justify-center text-8xl font-bold uppercase text-[#d3ad59]">
              {initials || <User size={96} />}
            </span>
          )}
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center bg-[#0b1f38]/50 text-white">
              <LoaderCircle size={40} className="animate-spin" />
            </span>
          )}
        </div>

        <Alert success={message.success}>{message.text}</Alert>

        {confirming ? (
          <div className="flex flex-col gap-3 text-center">
            <p className="textFont text-sm text-[#1f3a5c]">{t("profile_page.avatar_modal.confirm_delete_prompt")}</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setConfirming(false)} disabled={Boolean(busy)} className="titleFont cursor-pointer rounded-xl border border-[#1f3a5c]/20 py-3 font-semibold text-[#2b4d78] hover:bg-gray-100">
                {t("profile_page.avatar_modal.confirm_no")}
              </button>
              <button type="button" onClick={remove} disabled={Boolean(busy)} className="titleFont cursor-pointer rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50">
                {t("profile_page.avatar_modal.confirm_yes")}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={Boolean(busy)}
              className="titleFont flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d3ad59] py-3 font-semibold text-[#1f3a5c] duration-300 hover:bg-[#2b4d78] hover:text-white disabled:opacity-50"
            >
              <Camera size={18} />
              {hasAvatar ? t("profile_page.avatar_modal.change") : t("profile_page.avatar_modal.upload")}
            </button>
            {user.avatar && (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                disabled={Boolean(busy)}
                className="titleFont flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={18} />
                {t("profile_page.avatar_modal.delete")}
              </button>
            )}
          </div>
        )}
        <input ref={fileRef} type="file" accept={IMAGE_TYPES.join(",")} onChange={upload} className="hidden" />
      </div>
    </dialog>
  )
}

const Profile = () => {
  const { t } = useTranslation()
  const user = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [leaving, setLeaving] = useState(false)
  const [avatarOpen, setAvatarOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [brokenImage, setBrokenImage] = useState("")

  if (!user) {
    return leaving ? <Navigate to="/" replace /> : <Navigate to="/login" state={{ from: "/profile" }} replace />
  }

  const TABS = [
    { key: "tickets", label: t("profile_page.tabs.tickets"), icon: Ticket },
    { key: "settings", label: t("profile_page.tabs.settings"), icon: SettingsIcon },
  ]

  const tab = params.get("tab") === "settings" ? "settings" : "tickets"
  const fullName = `${user.firstName} ${user.lastName}`.trim()
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`
  const hasAvatar = user.avatar && user.avatar !== brokenImage

  return (
    <section className="min-h-screen bg-[#f6f1e6] pb-20">
      <div className="relative overflow-hidden bg-[linear-gradient(135deg,#2b4d78_0%,#1f3a5c_55%,#0b1f38_100%)] pb-24 pt-44 text-white max-sm:pb-20 max-sm:pt-28">
        <svg className="pointer-events-none absolute inset-0 h-full w-full text-[#d3ad59] opacity-[0.12]" aria-hidden="true">
          <defs>
            <pattern id="profile-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="20" y="20" width="32" height="32" />
                <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
                <circle cx="36" cy="36" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#profile-pattern)" />
        </svg>

        <div className="container relative flex items-center gap-6 px-4 max-sm:flex-col max-sm:gap-4 max-sm:text-center">
          <button
            type="button"
            onClick={() => setAvatarOpen(true)}
            aria-label={t("profile_page.header.avatar_aria")}
            className="group relative h-32 w-32 shrink-0 cursor-pointer rounded-full"
          >
            {hasAvatar ? (
              <img
                src={user.avatar}
                alt=""
                onError={() => setBrokenImage(user.avatar)}
                className="h-full w-full rounded-full border-4 border-[#d3ad59] object-cover shadow-xl"
              />
            ) : (
              <span className="titleFont flex h-full w-full items-center justify-center rounded-full border-4 border-white/20 bg-[#d3ad59] text-4xl font-bold uppercase text-[#1f3a5c] shadow-xl">
                {initials || <User size={44} />}
              </span>
            )}
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-[#0b1f38]/50 opacity-0 duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 size={28} />
            </span>
            <span className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1f3a5c] shadow-lg">
              <Camera size={18} />
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <p className="titleFont text-xs uppercase tracking-[0.35em] text-[#d3ad59]">{t("profile_page.header.eyebrow")}</p>
            <h1 className="titleFont mt-2 break-words text-4xl font-semibold max-sm:text-2xl">
              {fullName || t("profile_page.header.fallback_name")}
            </h1>
            <p className="textFont mt-1 break-all text-sm text-white/70">{user.email}</p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="titleFont flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold duration-200 hover:bg-white hover:text-[#1f3a5c]"
          >
            <LogOut size={16} />
            {t("profile_page.header.logout")}
          </button>
        </div>
      </div>

      <div className="container relative -mt-8 px-4">
        <div className="mx-auto flex w-fit max-w-full gap-1 rounded-full bg-white p-1.5 shadow-[0_15px_35px_-15px_rgba(31,58,92,0.45)]">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setParams(key === "tickets" ? {} : { tab: key }, { replace: true })}
              aria-pressed={tab === key}
              className={`titleFont flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold duration-200 max-sm:px-4 max-sm:text-xs ${
                tab === key ? "bg-[#1f3a5c] text-white" : "text-[#1f3a5c]/70 hover:bg-[#d3ad59]/15"
              }`}
            >
              <Icon size={16} className={tab === key ? "text-[#d3ad59]" : ""} />
              {label}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-[960px]">
          {tab === "tickets" ? <MyTickets /> : <Settings user={user} />}
        </div>
      </div>

      {confirmLogout && (
        <LogoutModal
          onClose={() => setConfirmLogout(false)}
          onConfirm={() => {
            setLeaving(true)
            logout()
            navigate("/", { replace: true })
          }}
        />
      )}

      {avatarOpen && <AvatarModal user={user} initials={initials} onClose={() => setAvatarOpen(false)} />}
    </section>
  )
}

export default Profile