import { useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Seo from "./Seo"

// Har bir sahifaning sarlavhasi va tavsifi (uz / ru / en). Kerak bo'lsa matnlarni o'zgartiring.
const PAGES = {
  "/": {
    title: { uz: "Bosh sahifa", ru: "Главная", en: "Home" },
    description: {
      uz: "Xiva muzeyi: tarixiy yodgorliklar, noyob kolleksiyalar, yangiliklar va chiptalar.",
      ru: "Музей Хивы: исторические памятники, уникальные коллекции, новости и билеты.",
      en: "Khiva Museum: historical monuments, unique collections, news and tickets.",
    },
  },
  "/aboutmuseum": {
    title: { uz: "Muzey haqida", ru: "О музее", en: "About the museum" },
    description: {
      uz: "Xiva muzeyining tarixi, vazifalari va faoliyati haqida ma'lumot.",
      ru: "История, задачи и деятельность музея Хивы.",
      en: "History, mission and activities of the Khiva Museum.",
    },
  },
  "/employes": {
    title: { uz: "Xodimlar", ru: "Сотрудники", en: "Staff" },
    description: {
      uz: "Xiva muzeyi xodimlari va mutaxassislari.",
      ru: "Сотрудники и специалисты музея Хивы.",
      en: "Staff and specialists of the Khiva Museum.",
    },
  },
  "/collection": {
    title: { uz: "Kolleksiyalar", ru: "Коллекции", en: "Collections" },
    description: {
      uz: "Xiva muzeyining noyob eksponatlari va kolleksiyalari.",
      ru: "Уникальные экспонаты и коллекции музея Хивы.",
      en: "Unique exhibits and collections of the Khiva Museum.",
    },
  },
  "/galery": {
    title: { uz: "Galereya", ru: "Галерея", en: "Gallery" },
    description: {
      uz: "Xiva muzeyi va tarixiy joylarining fotosuratlari.",
      ru: "Фотографии музея Хивы и исторических мест.",
      en: "Photos of the Khiva Museum and historical sites.",
    },
  },
  "/news": {
    title: { uz: "Yangiliklar", ru: "Новости", en: "News" },
    description: {
      uz: "Xiva muzeyining so'nggi yangiliklari va tadbirlari.",
      ru: "Последние новости и события музея Хивы.",
      en: "Latest news and events of the Khiva Museum.",
    },
  },
  "/announcements": {
    title: { uz: "E'lonlar", ru: "Объявления", en: "Announcements" },
    description: {
      uz: "Xiva muzeyi e'lonlari va muhim xabarlar.",
      ru: "Объявления и важные сообщения музея Хивы.",
      en: "Announcements and important notices of the Khiva Museum.",
    },
  },
  "/contact": {
    title: { uz: "Aloqa", ru: "Контакты", en: "Contact" },
    description: {
      uz: "Xiva muzeyi bilan bog'lanish: manzil, telefon va xabar yuborish.",
      ru: "Связь с музеем Хивы: адрес, телефон и форма обратной связи.",
      en: "Contact the Khiva Museum: address, phone and message form.",
    },
  },
  "/tickets": {
    title: { uz: "Chiptalar", ru: "Билеты", en: "Tickets" },
    description: {
      uz: "Xiva muzeyi chiptalarini onlayn xarid qiling.",
      ru: "Купите билеты в музей Хивы онлайн.",
      en: "Buy Khiva Museum tickets online.",
    },
  },
  "/login": { title: { uz: "Kirish", ru: "Вход", en: "Log in" }, noindex: true },
  "/register": { title: { uz: "Ro'yxatdan o'tish", ru: "Регистрация", en: "Sign up" }, noindex: true },
  "/profile": { title: { uz: "Profil", ru: "Профиль", en: "Profile" }, noindex: true },
}

const normalize = (pathname) => pathname.replace(/\/+$/, "").toLowerCase() || "/"

/**
 * Layout ichida (Header/Outlet yonida) bir marta qo'ying: <RouteSeo />
 * Batafsil sahifalar (/news/:slug va hokazo) bu yerda yo'q, ular o'z <Seo /> sini o'zi beradi.
 */
const RouteSeo = () => {
  const { pathname } = useLocation()
  const { i18n } = useTranslation()
  const lang = (i18n.language || "uz").slice(0, 2)

  const page = PAGES[normalize(pathname)]
  if (!page) return null

  return (
    <Seo
      title={page.title?.[lang] || page.title?.uz}
      description={page.description?.[lang] || page.description?.uz}
      noindex={page.noindex}
    />
  )
}

export default RouteSeo