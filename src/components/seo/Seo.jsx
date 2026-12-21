import { Helmet } from "react-helmet-async"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router-dom"

const DEFAULT_IMAGE = "/og-image.jpg" // public/ papkasiga 1200x630 rasm qo'ying

const LOCALES = { uz: "uz_UZ", ru: "ru_RU", en: "en_US" }

/**
 * Har bir sahifada ishlating:
 *   <Seo title="Chiptalar" description="..." />
 *   <Seo title="Kirish" noindex />            // Google'da ko'rinmasin
 *   <Seo title={news.title} image={news.cover} type="article" />
 */
const Seo = ({ title, description, image = DEFAULT_IMAGE, noindex = false, type = "website" }) => {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()

  const lang = (i18n.language || "uz").slice(0, 2)
  const origin = window.location.origin
  const url = `${origin}${pathname === "/" ? "" : pathname.replace(/\/+$/, "")}`
  const fullTitle = title || ""
  const clean = (description || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().slice(0, 160)
  const desc =
    clean ||
    t("seo.default_description", "Xiva muzeyi: tarixiy yodgorliklar, kolleksiyalar, yangiliklar va chiptalar.")
  const img = /^https?:\/\//.test(image) ? image : `${origin}${image}`

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content={LOCALES[lang] || "uz_UZ"} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  )
}

export default Seo