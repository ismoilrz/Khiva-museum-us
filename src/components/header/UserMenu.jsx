import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { LogOut, User } from "lucide-react"
import { logout, useAuth } from "../../utils/auth"

const boxClass =
  "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2f5688]/30 bg-white text-[#2f5688] duration-200 hover:bg-[#0001]"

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
      className="m-auto w-[calc(100%-2rem)] max-w-[380px] rounded-3xl bg-white p-0 text-[#2f5688] backdrop:bg-[#2f5688]/40 backdrop:backdrop-blur-sm"
    >
      <div className="p-7 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
          <LogOut size={28} />
        </span>
        <h2 id="logout-title" className="titleFont mt-4 text-xl font-semibold">
          {t("user_menu.logout_modal.title")}
        </h2>
        <p className="textFont mt-2 text-sm text-[#2f5688]/80">{t("user_menu.logout_modal.description")}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="titleFont cursor-pointer rounded-xl border border-[#2f5688]/20 py-3 font-semibold text-[#2f5688] hover:bg-[#f5f6fa]"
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
        <User size={20} />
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
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d3ad59]/25 text-xs font-bold uppercase text-[#2f5688]">
            {initials || <User size={16} />}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-4 w-64 rounded-2xl border border-[#2f5688]/12 bg-white p-2 text-[#2f5688]">
          <div className="mb-1 rounded-xl bg-[#f5f6fa] px-4 py-3">
            {fullName && <p className="truncate text-sm font-bold">{fullName}</p>}
            <p className="break-all text-xs text-[#2f5688]/80">{user.email}</p>
          </div>
          <Link to="/profile" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium duration-150 hover:bg-[#2f5688]/6">
            <User size={17} className="text-[#9a772b]" />
            {t("user_menu.my_profile")}
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setConfirmLogout(true)
            }}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 duration-150 hover:bg-red-50"
          >
            <LogOut size={17} />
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