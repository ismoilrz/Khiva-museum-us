import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Api from "../../api/api.service"
import Loading from "../../components/loader/loading"
import { ArrowLeft, CalendarDays, Check, Eye, Link2, Send, Share2, ZoomIn } from "lucide-react"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Seo from "../../components/seo/Seo"

const ShareButton = ({ title }) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const getUrl = () => window.location.href

  const handleClick = async () => {
    const url = getUrl()
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: title || "", url })
      } catch {
        /*  */
      }
      return
    }
    setOpen((v) => !v)
  }

  const copyLink = async () => {
    const url = getUrl()
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      document.body.removeChild(ta)
    }
    setCopied(true)
  }

  const url = encodeURIComponent(getUrl())
  const text = encodeURIComponent(title || "")

  const links = [
    {
      key: "telegram",
      label: t("announcements_detail.share.telegram"),
      href: `https://t.me/share/url?url=${url}&text=${text}`,
      icon: <Send size={16} />,
    },
  ]

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={handleClick}
        aria-haspopup="menu"
        aria-expanded={open}
        className="textFont inline-flex items-center gap-2 rounded-full bg-[#2b4d78] px-5 py-2.5 text-base font-medium text-white shadow-[0_10px_22px_-10px_rgba(43,77,120,0.8)] duration-200 hover:bg-[#d3ad59] max-sm:px-4 max-sm:text-sm"
      >
        <Share2 size={17} />
        {t("announcements_detail.share.button")}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute bottom-full right-0 z-30 mb-3 w-56 overflow-hidden rounded-2xl border border-[#d3ad59]/40 bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(31,58,92,0.55)]"
        >
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="textFont flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#1f3a5c] duration-150 hover:bg-[#d3ad59]/15"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2b4d78]/10 text-[#2b4d78]">
                {l.icon}
              </span>
              {l.label}
            </a>
          ))}

          <div className="my-1 h-px bg-[#1f3a5c]/10" />

          <button
            type="button"
            role="menuitem"
            onClick={copyLink}
            className="textFont flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#1f3a5c] duration-150 hover:bg-[#d3ad59]/15"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full duration-200 ${
                copied ? "bg-[#2fa564]/15 text-[#2fa564]" : "bg-[#2b4d78]/10 text-[#2b4d78]"
              }`}
            >
              {copied ? <Check size={16} /> : <Link2 size={16} />}
            </span>
            {copied ? t("announcements_detail.share.copied") : t("announcements_detail.share.copy_link")}
          </button>
        </div>
      )}
    </div>
  )
}

const AnnouncementsDetail = () => {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const { t, i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    if (!slug) return

    let cancelled = false

    const fetchDetail = async () => {
      setLoading(true)
      setError(null)
      setItem(null)
      setLightboxIndex(-1)
      try {
        const res = await Api.get(`/announcement/${slug}`)
        const responseData = res.data.data || res.data.announcement || res.data
        if (!cancelled) setItem(responseData)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : t("announcements_detail.error"))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchDetail()
    return () => {
      cancelled = true
    }
  }, [slug])

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  const images = (item?.images || []).filter((img) => img?.url)
  const restImages = images.slice(1)
  const title = item?.title?.[currentLang]

  return (
    <div className="bg-white min-h-screen">
      <Seo
        title={title}
        description={item?.description?.[currentLang]}
        image={images[0]?.url}
        type="article"
      />
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className="text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3">{t("announcements_detail.banner.eyebrow")}</span>
          <h1 className="text-[44px] max-sm:text-[30px] font-semibold titleFont px-4 text-shadow-[2px_2px_10px_#0006]">
            {t("announcements_detail.banner.title")}
          </h1>
          <span className="mt-4 flex items-center gap-3 text-[#d3ad59]">
            <span className="h-px w-16 bg-[#d3ad59]" />
            <span className="text-sm">❖</span>
            <span className="h-px w-16 bg-[#d3ad59]" />
          </span>
        </div>
      </div>

      {/* Naqshli orqa fon */}
      <div className="relative bg-white">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#1f3a5c] opacity-[0.06]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="announcement-detail-pattern" width="72" height="72" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="20" y="20" width="32" height="32" />
                <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
                <circle cx="36" cy="36" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#announcement-detail-pattern)" />
        </svg>

        <div className="container relative py-14 max-sm:py-8">
          {loading ? (
            <div className="flex min-h-[40vh] items-center justify-center">
              <Loading />
            </div>
          ) : error ? (
            <div className="mx-auto flex min-h-[30vh] max-w-4xl flex-col items-center justify-center gap-5 text-center">
              <p className="rounded-xl border border-[#d3ad59]/40 bg-[#d3ad59]/10 px-6 py-4 text-[#1f3a5c]">
                {error}
              </p>
              <Link
                to="/announcements"
                className="textFont group inline-flex items-center gap-2 text-base font-medium text-[#2b4d78] duration-200 hover:text-[#b8913c]"
              >
                <ArrowLeft size={18} className="duration-200 group-hover:-translate-x-1" />
                {t("announcements_detail.all_announcements")}
              </Link>
            </div>
          ) : !item ? null : (
            <article className="mx-auto max-w-4xl rounded-3xl border border-[#d3ad59]/40 bg-white px-12 py-10 shadow-[0_24px_60px_-30px_rgba(31,58,92,0.45)] max-md:px-7 max-sm:rounded-2xl max-sm:px-5 max-sm:py-7">
              {images.length > 0 && (
                <div className="mb-10">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#1f3a5c]/5 shadow-[0_16px_40px_-18px_rgba(31,58,92,0.6)] max-sm:aspect-[4/3]"
                  >
                    <img
                      className="h-full w-full object-cover duration-500 group-hover:scale-105"
                      src={images[0].url}
                      alt={title || ""}
                      loading="eager"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#1f3a5c]/0 duration-300 group-hover:bg-[#1f3a5c]/25">
                      <ZoomIn
                        size={40}
                        className="scale-75 text-white opacity-0 duration-300 group-hover:scale-100 group-hover:opacity-100"
                      />
                    </span>
                    {images.length > 1 && (
                      <span className="absolute bottom-4 left-4 rounded-full bg-[#1f3a5c]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                        1 / {images.length}
                      </span>
                    )}
                  </button>

                  {restImages.length > 0 && (
                    <div className="mt-4 grid grid-cols-4 gap-3 max-sm:grid-cols-3">
                      {restImages.map((img, i) => (
                        <button
                          key={img.id || img._id || i}
                          type="button"
                          onClick={() => setLightboxIndex(i + 1)}
                          className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-[#1f3a5c]/5 shadow-[0_8px_20px_-12px_rgba(31,58,92,0.55)]"
                        >
                          <img
                            className="h-full w-full object-cover duration-500 group-hover:scale-110"
                            src={img.url}
                            alt=""
                            loading="lazy"
                          />
                          <span className="absolute inset-0 bg-[#1f3a5c]/0 duration-300 group-hover:bg-[#1f3a5c]/20" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Sana (va bo'lsa ko'rishlar) */}
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="titleFont flex items-center gap-2 rounded-full bg-[#d3ad59] px-4 py-1.5 text-sm font-semibold text-white">
                  <CalendarDays size={16} />
                  {formatDate(item.createdAt)}
                </span>
                {item.views !== undefined && (
                  <span className="flex items-center gap-2 rounded-full border border-[#1f3a5c]/15 px-4 py-1.5 text-sm font-medium text-[#2b4d78]">
                    <Eye size={16} className="text-[#d3ad59]" />
                    {item.views ?? 0}
                  </span>
                )}
              </div>

              <h2 className="titleFont text-4xl font-bold leading-tight text-[#2b4d78] max-sm:text-2xl">
                {title}
              </h2>

              <span className="my-6 flex items-center gap-3 text-[#d3ad59]">
                <span className="h-px w-16 bg-[#d3ad59]" />
                <span className="text-sm">❖</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#d3ad59]/60 to-transparent" />
              </span>

              <div
                className="textFont space-y-4 text-justify text-lg leading-relaxed text-[#1f3a5c]/85 max-sm:text-sm [&_p]:mb-4"
                dangerouslySetInnerHTML={{ __html: item.description?.[currentLang] }}
              />

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1f3a5c]/10 pt-6">
                <Link
                  to="/announcements"
                  className="textFont group inline-flex items-center gap-2 text-base font-medium text-[#2b4d78] duration-200 hover:text-[#b8913c]"
                >
                  <ArrowLeft size={18} className="duration-200 group-hover:-translate-x-1" />
                  {t("announcements_detail.all_announcements")}
                </Link>

                <ShareButton title={title} />
              </div>
            </article>
          )}
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={images.map((img) => ({ src: img.url }))}
      />
    </div>
  )
}

export default AnnouncementsDetail