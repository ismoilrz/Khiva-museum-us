import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { LogOut, User } from "lucide-react"
import { logout, useAuth } from "../../utils/auth"

const boxClass =
  "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 text-white duration-200 hover:border-[#d3ad59]"

export const LogoutModal = ({ onConfirm, onClose }) => {
  const { t } = useTranslation()
  const dialogRef = useRef(null)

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="logout-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-[380px] rounded-3xl bg-white p-0 text-[#1f3a5c] shadow-2xl backdrop:bg-[#0b1f38]/75 backdrop:backdrop-blur-sm"
    >
      <div className="p-7 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
          <LogOut size={28} />
        </span>
        <h2 id="logout-title" className="titleFont mt-4 text-xl font-semibold">
          {t("user_menu.logout_modal.title")}
        </h2>
        <p className="textFont mt-2 text-sm text-[#1f3a5c]/60">{t("user_menu.logout_modal.description")}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="titleFont cursor-pointer rounded-xl border border-[#1f3a5c]/20 py-3 font-semibold text-[#2b4d78] hover:bg-gray-100"
          >
            {t("user_menu.logout_modal.cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="titleFont cursor-pointer rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700"
          >
            {t("user_menu.logout_modal.confirm")}
          </button>
        </div>
      </div>
    </dialog>
  )
}

const UserMenu = () => {
  const { t } = useTranslation()
  const user = useAuth()
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [brokenImage, setBrokenImage] = useState("")
  const ref = useRef(null)

  useEffect(() => setOpen(false), [pathname, search])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  if (!user) {
    return (
      <Link to="/login" state={{ from: pathname }} className={boxClass} aria-label={t("user_menu.login_aria")}>
        <User />
      </Link>
    )
  }

  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}` || user.email.charAt(0)
  const fullName = `${user.firstName} ${user.lastName}`.trim()

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={boxClass}
        aria-expanded={open}
        aria-label={t("user_menu.profile_aria")}
      >
        {user.avatar && user.avatar !== brokenImage ? (
          <img
            src={user.avatar}
            alt=""
            onError={() => setBrokenImage(user.avatar)}
            className="h-[90%] w-[90%] rounded-full object-cover"
          />
        ) : (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d3ad59] text-xs font-bold uppercase text-[#1f3a5c]">
            {initials || <User size={16} />}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 min-w-[220px] rounded-xl bg-white py-2 text-[#1f3a5c] shadow-lg">
          <div className="border-b border-[#1f3a5c]/10 px-4 pb-2">
            {fullName && <p className="text-sm font-semibold">{fullName}</p>}
            <p className="break-all text-xs text-[#1f3a5c]/60">{user.email}</p>
          </div>
          <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100">
            <User size={16} />
            {t("user_menu.my_profile")}
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setConfirmLogout(true)
            }}
            className="flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
          >
            <LogOut size={16} />
            {t("user_menu.logout")}
          </button>
        </div>
      )}

      {confirmLogout && (
        <LogoutModal
          onClose={() => setConfirmLogout(false)}
          onConfirm={() => {
            setConfirmLogout(false)
            logout()
          }}
        />
      )}
    </div>
  )
}

export default UserMenu
