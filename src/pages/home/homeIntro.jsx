import { Tickets } from "lucide-react"
import Pick from "../../assets/homeIntro.webp"
import Nq from "../../assets/naqsh1-removebg-preview.png"

const HomeIntro = () => {
  return (
    <section className="home-intro">
        <div className="container flex py-20 gap-6 max-lg:flex-col-reverse">
            <div className="max-w-1/2 max-lg:max-w-full">
            <h1 className="titleFont leading-[130%] max-lg:mt-4 max-sm:mt-1 font-medium max-lg:text-center max-lg:text-[40px] max-sm:text-2xl text-[50px]">Xiva davlat muzey qo'riqxonasi – 1970 yildan beri tarix merosi</h1>
            <div className="h-10 w-[90%] max-sm:hidden my-3"><img className="h-full w-full object-cover max-lg:ml-15 max-md:ml-8 ml-[-10px]" src={Nq} alt="" /></div>
            <p className="text-lg max-sm:mt-6 max-sm:text-sm textFont max-w-[90%] max-lg:max-w-[95%] text-justify max-lg:mx-auto">
                Xiva davlat muzey qo'riqxonasi 1970 yilda tashkil etilgan bo‘lib, 
                Xiva va uning atrofi hududning boy tarixiy merosini saqlash va namoyish 
                etishga bag‘ishlangan nufuzli madaniy va ta’lim muassasasidir. Ko‘p 
                tarmoqli markaz sifatida muzey tadqiqot, konservatsiya va omma ta’limida 
                muhim rol o‘ynaydi. U Xivaning o'tmishidagi san’at, me’morlik va kundalik 
                hayot an’analari aks etgan keng kolleksiyaga ega. Muzey shahar madaniy 
                merosining nafaqat qo‘riqchisi, balki mahalliy aholi va mehmonlar orasida 
                tarixiy ongni rivojlantirish va qadrlash uchun markaz sifatida xizmat qiladi. 
                Tashkil topganidan buyon Xiva davlat muzey qo'riqxonasi ilmiy tadqiqotlarni 
                qo‘llab-quvvatlash va madaniy muloqotni rivojlantirishda muhim rol o‘ynab, 
                O‘zbekiston tarixini asrashda asosiy muassasa sifatida o‘z o‘rnini mustahkamladi.
            </p>
            <div className="flex gap-1 mt-6 max-lg:w-full max-lg:flex max-lg:justify-center max-md:pt-6">
                <button className="flex items-center gap-2 px-4 border-2 text-white bg-[#d3ad59] border-[#d3ad59] py-2 bg-none rounded-l-full bg-cover bg-center">Chipta olish <Tickets size={18} /></button>
                <button className="px-4 border-2 text-white bg-[#d3ad59] border-[#d3ad59] py-2 bg-none rounded-r-full bg-cover bg-center">Batafsil</button>
            </div>
        </div>
        <div className="h-full max-lg:w-[70%] max-md:w-[80%] max-sm:w-[90%] max-lg:mx-auto">
            <img className="rounded-t-full" src={Pick} alt="" />
        </div>
        </div>
    </section>
  )
}

export default HomeIntro