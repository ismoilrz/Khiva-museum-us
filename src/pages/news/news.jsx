import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Eye, ArrowRight } from 'lucide-react'
import Api from '../../api/api.service'
import Loading from '../../components/loader/loading'
import { Link } from 'react-router-dom'

const News = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { t, i18n } = useTranslation()
  const currentLang = i18n.language || "uz"

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await Api.get('/news')
        setData(res.data.data || res.data)
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError(t("news_page.error"))
        }
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  return (
    <div className="bg-white">
      <div className="h-[420px] max-sm:h-[320px] w-full relative overflow-hidden">
        <img className="h-full w-full object-cover blur-[3px] scale-105" src="https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f3a5c]/80 via-[#1f3a5c]/60 to-[#1f3a5c]/90 z-10 flex flex-col justify-end items-center text-white pb-24 max-sm:pb-16 px-4 text-center">
          <span className='text-[#d3ad59] tracking-[0.35em] text-xs uppercase mb-3'>{t("news_page.banner.eyebrow")}</span>
          <h1 className='text-[44px] max-sm:text-[30px] font-semibold titleFont text-shadow-[2px_2px_10px_#0006]'>{t("news_page.banner.title")}</h1>
          <span className='mt-4 flex items-center gap-3 text-[#d3ad59]'>
            <span className='h-px w-16 bg-[#d3ad59]' />
            <span className='text-sm'>❖</span>
            <span className='h-px w-16 bg-[#d3ad59]' />
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-14 max-sm:py-10">
        {loading ? (
          <div className="flex justify-center items-center">
            <Loading />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center bg-white px-4">
            <p className="rounded-xl border border-[#d3ad59]/40 bg-[#d3ad59]/10 px-6 py-4 text-[#1f3a5c]">
              {error}
            </p>
          </div>
        ) : data.length === 0 ? (
          <p className="py-20 text-center text-[#2b4d78]/60">{t("news_page.empty")}</p>
        ) : (
          <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-6">
            {data.map((item) => (
              <Link key={item.id || item._id} to={`/news/${item.slug}`} className="flex h-full">
                <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#1f3a5c]/10 bg-white shadow-[0_4px_20px_-8px_rgba(31,58,92,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d3ad59]/60 hover:shadow-[0_18px_40px_-12px_rgba(31,58,92,0.35)]">
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#2b4d78]/5">
                    {item.images?.[0]?.url ? (
                      <img
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        src={item.images[0].url}
                        alt={item.title?.[currentLang] || ""}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-3xl text-[#d3ad59]">❖</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2b4d78]/50 via-transparent to-transparent" />

                    <span className="absolute left-4 top-4 titleFont flex items-center gap-1.5 rounded-full bg-[#d3ad59] px-3 py-1 text-xs font-semibold text-[#fff] shadow-[2px_2px_10px_#0006]">
                      <CalendarDays size={13} />
                      {formatDate(item.createdAt)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="titleFont line-clamp-2 min-h-[3.5rem] text-xl font-semibold leading-snug text-[#2b4d78] transition-colors group-hover:text-[#b8913c]">
                      {item.title?.[currentLang]}
                    </h4>

                    <div className="my-4 h-px w-12 shrink-0 bg-[#d3ad59] transition-all duration-300 group-hover:w-24" />

                    <div
                      className="line-clamp-3 min-h-[4.5rem] text-sm textFont leading-relaxed text-[#000]/70 [&_p]:m-0"
                      dangerouslySetInnerHTML={{ __html: item.description?.[currentLang] }}
                    />

                    <div className="mt-auto flex items-center justify-between border-t border-[#1f3a5c]/10 pt-4">
                      <span className="flex items-center gap-1.5 text-sm text-[#2b4d78]/60">
                        <Eye size={16} className="text-[#d3ad59]" />
                        {item.views ?? 0}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-medium text-[#2b4d78] transition-all group-hover:gap-2 group-hover:text-[#b8913c]">
                        {t("news_page.details")} <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default News
