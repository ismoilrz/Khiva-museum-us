import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Trans, useTranslation } from "react-i18next"
import { Check, ChevronLeft, LoaderCircle, Mail, Minus, Plus, Ticket, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import Api from "../../api/api.service"
import { authConfig } from "../../utils/auth"

const STORAGE_KEY = "ticket_pending_order"
const MY_TICKETS_PATH = "/profile?tab=tickets"
const RESEND_SECONDS = 60
const CODE_LENGTH = 6

const readPending = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

const savePending = (value) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    /* */
  }
}

const clearPending = () => {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    /*  */
  }
}

// eslint-disable-next-line react-refresh/only-export-components
export const getPendingTicket = () => readPending()?.ticket || null

const formatPrice = (price) => Number(price || 0).toLocaleString("ru-RU")

const formatDate = (value) => (value ? String(value).slice(0, 10).split("-").reverse().join(".") : "")

const todayLocal = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const cleanPhone = (phone) => phone.replace(/[\s()-]/g, "")

const validate = (form, t) => {
  const errors = {}
  if (form.customerName.trim().length < 2) errors.customerName = t("purchase_modal.validation.name_required")
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail.trim())) errors.customerEmail = t("purchase_modal.validation.email_invalid")
  if (!/^\+\d{9,15}$/.test(cleanPhone(form.customerPhone))) errors.customerPhone = t("purchase_modal.validation.phone_invalid")
  if (!form.visitDate) errors.visitDate = t("purchase_modal.validation.date_required")
  else if (form.visitDate < todayLocal()) errors.visitDate = t("purchase_modal.validation.date_past")
  return errors
}

const parseApiError = (err, t) => {
  const body = err?.response?.data
  const fields = {}
  const other = []

  body?.errors?.forEach(({ path, message }) => {
    const key = String(path || "").split(".").pop()
    if (["customerName", "customerEmail", "customerPhone", "quantity", "visitDate", "code"].includes(key)) {
      fields[key] = message
    } else if (message) {
      other.push(message)
    }
  })

  const hasFields = Object.keys(fields).length > 0
  const general =
    other.join(". ") || (hasFields ? "" : body?.error || t("purchase_modal.errors.generic"))

  return { fields, general }
}

const inputClass = (error) =>
  `textFont mt-1.5 h-12 w-full rounded-xl border bg-white px-4 text-base text-[#1f3a5c] outline-none duration-200 focus:border-[#d3ad59] ${
    error ? "border-red-500" : "border-[#1f3a5c]/15"
  }`

const Field = ({ label, error, ...props }) => (
  <label className="block">
    <span className="titleFont text-sm font-semibold text-[#1f3a5c]">{label}</span>
    <input {...props} aria-invalid={Boolean(error)} className={inputClass(error)} />
    {error && <span className="textFont mt-1 block text-sm text-red-600">{error}</span>}
  </label>
)

const SubmitButton = ({ busy, disabled, children, ...props }) => (
  <button
    type="submit"
    disabled={busy || disabled}
    className="titleFont flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#d3ad59] px-5 py-3 text-base font-semibold text-[#1f3a5c] duration-300 hover:bg-[#2b4d78] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#d3ad59] disabled:hover:text-[#1f3a5c]"
    {...props}
  >
    {busy && <LoaderCircle size={18} className="animate-spin" />}
    {children}
  </button>
)

const Row = ({ label, value }) => (
  <div className="flex justify-between gap-4 py-2.5">
    <dt className="textFont text-sm text-[#1f3a5c]/60">{label}</dt>
    <dd className="titleFont text-right text-sm font-semibold text-[#1f3a5c]">{value}</dd>
  </div>
)

const PurchaseModal = ({ ticket, lang, onClose }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dialogRef = useRef(null)
  const backdropPressed = useRef(false)

  const [pending, setPending] = useState(() => {
    const saved = readPending()
    return saved?.ticket?.id === ticket.id ? saved : null
  })
  const [step, setStep] = useState(pending ? "code" : "form")
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "+998",
    quantity: 1,
    visitDate: "",
  })
  const [code, setCode] = useState("")
  const [order, setOrder] = useState(null)
  const [busy, setBusy] = useState(null)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState({ type: "", text: "" })
  const [now, setNow] = useState(() => Date.now())

  const title = ticket.title?.[lang] || ticket.title?.uz || ""
  const secondsLeft = pending ? Math.max(0, Math.ceil((pending.resendAt - now) / 1000)) : 0

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
      dialog.close()
    }
  }, [])

  useEffect(() => {
    if (step !== "code") return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [step])

  const resetMessages = () => {
    setErrors({})
    setMessage({ type: "", text: "" })
  }

  const showApiError = (err) => {
    const { fields, general } = parseApiError(err, t)
    setErrors(fields)
    setMessage({ type: "error", text: general })
  }

  const requestClose = (force = false) => {
    if (busy) return
    if (step === "done" && force !== true) return
    if (step === "code" && !window.confirm(t("purchase_modal.confirm_close"))) return
    clearPending()
    onClose()
  }

  const change = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const handlePurchase = async (e) => {
    e.preventDefault()
    if (busy) return
    resetMessages()

    const found = validate(form, t)
    if (Object.keys(found).length) return setErrors(found)

    setBusy("purchase")
    try {
      const res = await Api.post("/tickets/purchase", {
        ticketId: ticket.id,
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        customerPhone: cleanPhone(form.customerPhone),
        quantity: form.quantity,
        visitDate: form.visitDate,
      }, authConfig())

      const next = {
        ticket,
        orderId: res.data.orderId,
        email: res.data.customerEmail || form.customerEmail.trim(),
        totalPrice: res.data.totalPrice,
        resendAt: Date.now() + RESEND_SECONDS * 1000,
      }
      savePending(next)
      setPending(next)
      setCode("")
      setStep("code")
    } catch (err) {
      showApiError(err)
    } finally {
      setBusy(null)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    if (busy || code.length !== CODE_LENGTH) return
    resetMessages()
    setBusy("verify")
    try {
      const res = await Api.post("/tickets/verify", { orderId: pending.orderId, code }, authConfig())
      clearPending()
      setOrder(res.data.order)
      setStep("done")
    } catch (err) {
      showApiError(err)
    } finally {
      setBusy(null)
    }
  }

  const handleResend = async () => {
    if (busy || secondsLeft > 0) return
    resetMessages()
    setBusy("resend")
    try {
      await Api.post("/tickets/resend-code", { orderId: pending.orderId })
      const next = { ...pending, resendAt: Date.now() + RESEND_SECONDS * 1000 }
      savePending(next)
      setPending(next)
      setNow(Date.now())
      setCode("")
      setMessage({ type: "success", text: t("purchase_modal.code.resent_success") })
    } catch (err) {
      showApiError(err)
    } finally {
      setBusy(null)
    }
  }

  const backToForm = () => {
    clearPending()
    setPending(null)
    setCode("")
    resetMessages()
    setStep("form")
  }

  const stepNumber = { form: 1, code: 2, done: 3 }[step]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="purchase-title"
      onCancel={(e) => e.preventDefault()}
      onMouseDown={(e) => {
        backdropPressed.current = e.target === e.currentTarget
      }}
      onClick={(e) => {
        if (backdropPressed.current && e.target === e.currentTarget) requestClose()
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return
        e.preventDefault()
        requestClose()
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-[480px] flex-col overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-[#1f3a5c]/70 backdrop:backdrop-blur-sm open:flex max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none"
    >
      <header className="shrink-0 bg-[linear-gradient(150deg,#2b4d78_0%,#1f3a5c_100%)] px-6 py-5 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="titleFont text-[11px] uppercase tracking-[0.28em] text-[#d3ad59]">
              {t("purchase_modal.step_progress", { current: stepNumber, total: 3 })}
            </p>
            <h2 id="purchase-title" className="titleFont mt-1 text-xl font-semibold leading-snug">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => requestClose(true)}
            disabled={Boolean(busy)}
            aria-label={t("purchase_modal.close_aria")}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 duration-200 hover:bg-white/20 disabled:opacity-40"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-4 flex gap-2" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`h-1 flex-1 rounded-full ${n <= stepNumber ? "bg-[#d3ad59]" : "bg-white/20"}`} />
          ))}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 purMod">
        {message.text && (
          <p
            role="alert"
            className={`textFont mb-4 rounded-xl px-4 py-3 text-sm ${
              message.type === "error" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"
            }`}
          >
            {message.text}
          </p>
        )}

        {step === "form" && (
          <form onSubmit={handlePurchase} noValidate className="flex flex-col gap-4">
            <Field
              label={t("purchase_modal.form.full_name_label")}
              value={form.customerName}
              onChange={(e) => change("customerName", e.target.value)}
              error={errors.customerName}
              autoComplete="name"
              autoFocus
            />
            <Field
              label={t("purchase_modal.form.email_label")}
              type="email"
              value={form.customerEmail}
              onChange={(e) => change("customerEmail", e.target.value)}
              error={errors.customerEmail}
              autoComplete="email"
            />
            <Field
              label={t("purchase_modal.form.phone_label")}
              type="tel"
              value={form.customerPhone}
              onChange={(e) => change("customerPhone", e.target.value)}
              error={errors.customerPhone}
              autoComplete="tel"
            />
            <Field
              label={t("purchase_modal.form.visit_date_label")}
              type="date"
              min={todayLocal()}
              value={form.visitDate}
              onChange={(e) => change("visitDate", e.target.value)}
              error={errors.visitDate}
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="titleFont text-sm font-semibold text-[#1f3a5c]">{t("purchase_modal.form.quantity_label")}</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => change("quantity", form.quantity - 1)}
                    disabled={form.quantity <= 1}
                    aria-label={t("purchase_modal.form.decrease_aria")}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1f3a5c]/15 text-[#2b4d78] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus size={16} />
                  </button>
                  <output className="titleFont w-8 text-center text-lg font-semibold text-[#1f3a5c]">
                    {form.quantity}
                  </output>
                  <button
                    type="button"
                    onClick={() => change("quantity", form.quantity + 1)}
                    aria-label={t("purchase_modal.form.increase_aria")}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1f3a5c]/15 text-[#2b4d78]"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              {errors.quantity && <p className="textFont mt-1 text-sm text-red-600">{errors.quantity}</p>}
            </div>

            <div className="flex items-baseline justify-between border-t border-dashed border-[#d3ad59] pt-4">
              <span className="textFont text-sm text-[#1f3a5c]/60">{t("purchase_modal.form.total_label")}</span>
              <span className="titleFont text-2xl font-semibold text-[#1f3a5c]">
                {formatPrice(ticket.price * form.quantity)} {t("purchase_modal.currency")}
              </span>
            </div>

            <SubmitButton busy={busy === "purchase"}>{t("purchase_modal.form.get_code")}</SubmitButton>
          </form>
        )}

        {step === "code" && (
          <form onSubmit={handleVerify} className="flex flex-col gap-4 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d3ad59]/20 text-[#b8913c]">
              <Mail size={26} />
            </span>
            <p className="textFont text-sm text-[#1f3a5c]/70">
              <Trans
                i18nKey="purchase_modal.code.instruction"
                values={{ email: pending.email }}
                components={{ 1: <b className="break-all text-[#1f3a5c]" /> }}
              />
            </p>
            <p className="titleFont text-lg font-semibold text-[#1f3a5c]">
              {formatPrice(pending.totalPrice)} {t("purchase_modal.currency")}
            </p>

            <div>
              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
                  setErrors({})
                }}
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-label={t("purchase_modal.code.input_aria")}
                placeholder="••••••"
                autoFocus
                className={`${inputClass(errors.code)} !h-14 text-center !text-2xl tracking-[0.5em]`}
              />
              {errors.code && <p className="textFont mt-1 text-sm text-red-600">{errors.code}</p>}
            </div>

            <SubmitButton busy={busy === "verify"} disabled={code.length !== CODE_LENGTH || busy === "resend"}>
              {t("purchase_modal.code.verify")}
            </SubmitButton>

            <button
              type="button"
              onClick={handleResend}
              disabled={secondsLeft > 0 || Boolean(busy)}
              className="titleFont cursor-pointer text-sm font-semibold text-[#2b4d78] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {secondsLeft > 0
                ? t("purchase_modal.code.resend_wait", { seconds: secondsLeft })
                : t("purchase_modal.code.resend")}
            </button>
            <button
              type="button"
              onClick={backToForm}
              disabled={Boolean(busy)}
              className="textFont flex cursor-pointer items-center justify-center gap-1 text-sm text-[#1f3a5c]/60 disabled:opacity-50"
            >
              <ChevronLeft size={16} />
              {t("purchase_modal.code.edit_details")}
            </button>
          </form>
        )}

        {step === "done" && order && (
          <div className="flex flex-col gap-4 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d3ad59] text-white">
              <Check size={32} strokeWidth={3} />
            </span>
            <div>
              <h3 className="titleFont text-2xl font-semibold text-[#1f3a5c]">{t("purchase_modal.done.title")}</h3>
              <p className="textFont mt-1 text-sm text-[#1f3a5c]/70">
                {t("purchase_modal.done.sent_notice", { email: order.customerEmail })}
              </p>
            </div>

            <dl className="divide-y divide-[#1f3a5c]/10 rounded-xl border border-[#d3ad59]/50 px-4 text-left">
              <Row label={t("purchase_modal.done.ticket_number_label")} value={order.ticketNumber} />
              <Row label={t("purchase_modal.done.visit_date_label")} value={formatDate(order.visitDate)} />
              <Row
                label={t("purchase_modal.done.valid_until_label")}
                value={t("purchase_modal.done.valid_until_value", { date: formatDate(order.validUntil) })}
              />
              <Row label={t("purchase_modal.done.quantity_label")} value={order.quantity} />
              <Row label={t("purchase_modal.done.total_persons_label")} value={order.totalPersons} />
              <Row
                label={t("purchase_modal.done.total_label")}
                value={`${formatPrice(order.totalPrice)} ${t("purchase_modal.currency")}`}
              />
            </dl>

            <SubmitButton type="button" onClick={() => navigate(MY_TICKETS_PATH)}>
              <Ticket size={18} />
              {t("purchase_modal.done.my_tickets", "Mening chiptalarim")}
            </SubmitButton>
            <button
              type="button"
              onClick={onClose}
              className="titleFont flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#2b4d78] bg-white px-5 py-3 text-base font-semibold text-[#2b4d78] duration-300 hover:bg-[#2b4d78] hover:text-white"
            >
              {t("purchase_modal.done.close")}
            </button>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default PurchaseModal