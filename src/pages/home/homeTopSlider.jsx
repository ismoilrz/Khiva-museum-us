import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
// import heroSlide2 from "../../assets/heroSlide2.jpg"

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { MapPin } from 'lucide-react';

const slidesData = [
  {
    id: 1,
    image: "https://img.pac.ru/resorts/213093/422456/big/BA50999F7F0001015388D5174B197A6A.jpg",
    title: "ICHAN QAL'A",
    subtitle: "Xorazm viloyati Xiva shahri"
  },
  {
    id: 2,
    image: "https://turkmenistan.gov.tm/storage/app/media/Images/2021/08-2021/28082021/2808-me4et.jpg", 
    title: "ARDA KHIVA - TARIXIY XIVADA ZAMONAVIY HAYOT",
    subtitle: "Xorazm viloyati Xiva shahri"
  },
  {
    id: 3,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Khiva%2C_Kalta_Minor_Minaret%2C_Uzbekistan_%286132641582%29.jpg", 
    title: "KALTA MINOR - XIVANING TUGALLANMAGAN RAMZI",
    subtitle: "Xorazm viloyati Xiva shahri"
  }
];

const HomeTopSlider = () => {
  return (
    <section className="w-full h-screen relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect={'fade'} 
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: '.custom-pagination', 
        }}
        loop={true}
        className="w-full h-full"
      >
        {slidesData.map((slide) => (
          <SwiperSlide key={slide.id} className="w-full h-full relative">
            <div className="absolute top-0 left-0 inset-0 bg-[#0008] z-10"></div>

            <img 
              className="h-full w-full object-cover" 
              src={slide.image} 
              alt={slide.title} 
            />

            <div className="absolute inset-0 z-20 flex flex-col items-start justify-end text-start text-white container pb-20">
              <h1 className="text-5xl titleFont max-md:text-4xl max-sm:text-3xl mb-5 tracking-wide text-shadow-[2px_2px_15px_#000]">
                {slide.title}
              </h1>
              <div className="text-lg md:text-xl flex items-center gap-4 max-sm:gap-2 max-sm:text-sm font-medium text-white text-shadow-[2px_2px_8px_#0009]">
                <div className='w-10 max-sm:w-6 h-[2px] bg-white'></div> <MapPin /> {slide.subtitle}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-pagination absolute bottom-4! left-0 w-full z-30 flex justify-center gap-1 cursor-pointer"></div>
    </section>
  );
};

export default HomeTopSlider;