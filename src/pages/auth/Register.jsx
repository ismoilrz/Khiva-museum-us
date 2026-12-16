import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { Lock, Mail, User } from "lucide-react"
import Api from "../../api/api.service"
import { parseApiError, useAuth } from "../../utils/auth"
import { Alert, AuthLayout, Field, OtpStep, SubmitButton } from "./AuthParts"

const Register = () => {
  const user = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from || "/"

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" })
  const [profile, setProfile] = useState(null) // to'ldirilsa, kod bosqichi ochiladi
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState("")

  if (user) return <Navigate to={from} replace />

  const change = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError("")
    setErrors({})

    const data = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      password: form.password,
    }

    try {
      await Api.post("/register", data)
      setProfile({ firstName: data.firstName, lastName: data.lastName, email: data.email })
    } catch (err) {
      const { fields, general } = parseApiError(err)
      setErrors(fields)
      setError(general)
    } finally {
      setBusy(false)
    }
  }

  if (profile) {
    return (
      <AuthLayout title="Emailni tasdiqlang" subtitle={`Kod ${profile.email} manziliga yuborildi`}>
        <OtpStep profile={profile} onSuccess={() => navigate(from, { replace: true })} />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Ro'yxatdan o'tish">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Alert>{error}</Alert>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <Field label="Ism" icon={User} name="firstName" value={form.firstName} onChange={change} error={errors.firstName} autoComplete="given-name" required />
          <Field label="Familiya" icon={User} name="lastName" value={form.lastName} onChange={change} error={errors.lastName} autoComplete="family-name" required />
        </div>
        <Field label="Email" icon={Mail} type="email" name="email" value={form.email} onChange={change} error={errors.email} autoComplete="email" required />
        <Field label="Parol" icon={Lock} type="password" name="password" value={form.password} onChange={change} error={errors.password} autoComplete="new-password" minLength={6} placeholder="Kamida 6 ta belgi" required />
        <SubmitButton busy={busy}>Ro'yxatdan o'tish</SubmitButton>
        <p className="textFont text-center text-sm text-[#1f3a5c]/70">
          Hisobingiz bormi?{" "}
          <Link to="/login" state={{ from }} className="font-semibold text-[#2b4d78] underline">
            Kirish
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Register