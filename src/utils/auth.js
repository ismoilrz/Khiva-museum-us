import { useEffect, useSyncExternalStore } from "react"
import Api from "../api/api.service"

const TOKEN_KEY = "token"
const USER_KEY = "user"
const EVENT = "auth-change"

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const notify = () => window.dispatchEvent(new Event(EVENT))

const fileUrl = (url) => {
  if (!url) return ""
  try {
    return new URL(url, new URL(Api.defaults?.baseURL || "/", window.location.origin)).href
  } catch {
    return url
  }
}

const toUser = (data = {}) => {
  const image = data.images?.find((i) => i.mainImage) || data.images?.[0]
  return {
    firstName: data.firstName || "",
    lastName: data.lastName || "",
    email: data.email || "",
    role: data.role || "",
    createdAt: data.createdAt || "",
    avatar: fileUrl(image?.url),
  }
}

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  notify()
}

export const authConfig = (extra = {}) => {
  const token = read(TOKEN_KEY)
  return token ? { ...extra, headers: { ...extra.headers, Authorization: `Bearer ${token}` } } : extra
}

export const setUser = (apiUser) => {
  if (!apiUser || !read(TOKEN_KEY)) return
  localStorage.setItem(USER_KEY, JSON.stringify(toUser(apiUser)))
  notify()
}

let loadedToken = null 

export const refreshProfile = async () => {
  const token = read(TOKEN_KEY)
  if (!token || token === loadedToken) return
  loadedToken = token

  try {
    const res = await Api.get("/profile", authConfig())
    if (read(TOKEN_KEY) !== token) return 
    localStorage.setItem(USER_KEY, JSON.stringify(toUser(res.data.user)))
    notify()
  } catch (err) {
    loadedToken = null
    if (err?.response?.status === 401 && read(TOKEN_KEY) === token) logout()
  }
}

export const saveSession = (token, info) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(toUser(info)))
  loadedToken = null
  notify()
}

const subscribe = (callback) => {
  window.addEventListener(EVENT, callback)
  window.addEventListener("storage", callback) 
  return () => {
    window.removeEventListener(EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

let cachedKey = ""
let cachedUser = null

const getSnapshot = () => {
  const token = read(TOKEN_KEY)
  const raw = read(USER_KEY)
  const key = `${token}|${raw}`
  if (key !== cachedKey) {
    cachedKey = key
    try {
      cachedUser = token ? JSON.parse(raw) || toUser() : null
    } catch {
      cachedUser = toUser()
    }
  }
  return cachedUser
}

export const useAuth = () => {
  const user = useSyncExternalStore(subscribe, getSnapshot)

  useEffect(() => {
    refreshProfile()
  }, [user])

  return user
}

export const parseApiError = (err) => {
  const body = err?.response?.data
  const fields = {}
  body?.errors?.forEach(({ path, message }) => {
    const key = String(path || "").split(".").pop()
    if (key) fields[key] = message
  })
  return { fields, general: body?.error || "Xatolik yuz berdi. Qaytadan urinib ko'ring" }
}