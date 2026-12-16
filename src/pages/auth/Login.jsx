import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { Lock, Mail } from "lucide-react"
import Api from "../../api/api.service"
import { parseApiError, saveSession, useAuth } from "../../utils/auth"
import { Alert, AuthLayout, Field, OtpStep, SubmitButton } from "./AuthParts"

const Login = () => {
  const user = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from || "/"

  const [form, setForm] = useState({ email: "", password: "" })
  const [needOtp, setNeedOtp] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  if (user) return <Navigate to={from} replace />

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const email = form.email.trim()

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError("")
    try {
      const res = await Api.post("/login", { email, password: form.password })
      saveSession(res.data.token, { email })
      navigate(from, { replace: true })
    } catch (err) {
      const notVerified = err?.response?.data?.errors?.[0]?.message === "EMAIL_NOT_VERIFIED"
      if (err?.response?.status === 403 && notVerified) {
        try {
          await Api.post("/resend-otp", { email })
        } catch (resendError) {
          // 429: kod yaqinda yuborilgan, o'sha kod ishlaydi
          if (resendError?.response?.status !== 429) {
            setError(parseApiError(resendError).general)
            return
          }
        }
        setNeedOtp(true)
      } else {
        setError(parseApiError(err).general)
      }
    } finally {
      setBusy(false)
    }
  }

  if (needOtp) {
    return (
      <AuthLayout title="Emailni tasdiqlang" subtitle={`Kod ${email} manziliga yuborildi`}>
        <OtpStep profile={{ email }} onSuccess={() => navigate(from, { replace: true })} />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Kirish">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Alert>{error}</Alert>
        <Field label="Email" icon={Mail} type="email" name="email" value={form.email} onChange={change} autoComplete="email" required />
        <Field label="Parol" icon={Lock} type="password" name="password" value={form.password} onChange={change} autoComplete="current-password" required />
        <SubmitButton busy={busy}>Kirish</SubmitButton>
        <p className="textFont text-center text-sm text-[#1f3a5c]/70">
          Hisobingiz yo'qmi?{" "}
          <Link to="/register" state={{ from }} className="font-semibold text-[#2b4d78] underline">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Login