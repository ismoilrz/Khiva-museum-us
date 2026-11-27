import { useState, useEffect } from "react"
import { Menu, Phone, RectangleGoggles, User, ChevronDown } from "lucide-react"
import { Icon } from "@iconify/react";
import { NavLink } from "react-router-dom";
import Uzb from "../../assets/Uzb.webp"
import Rus from "../../assets/Rus.webp"
import Usa from "../../assets/Usa.jpg"

import Logo from "../../assets/logo.png"
import { MenuData } from "../../constants/menuData";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full transition-all duration-300">
      <div 
        className={`w-full bg-[#fff2] shadow-[1px_1px_9px_#0005] backdrop-blur-[3px] transition-all duration-100 overflow-hidden ${
          isScrolled ? "max-h-0 opacity-0 py-0" : "max-h-10 opacity-100 py-0"
        }`}
      >
        <div className="container h-10 flex justify-between items-center">
          <div className="h-full flex items-center gap-8">
            <button className="h-full flex items-center justify-center w-10 border-x border-x-[#e1e1e192] text-[#fff]"><Menu size={16} /></button>
            <div className="flex max-md:hidden gap-2 text-white items-center">
              <RectangleGoggles />
              Khiva 360°
            </div>
            <div className="text-white hidden md:block">{t("museum_shop")}</div>
          </div>

          <div className="h-full flex items-center gap-2">
            <div className="text-white hidden sm:flex gap-2">
              <Icon icon="akar-icons:youtube-fill" height="20" />
              <Icon icon="ant-design:instagram-outlined" height={'20'} />
              <Icon icon="carbon:email" height={'19'} />
            </div>
            <div className="flex max-sm:hidden items-center gap-1 text-white">
              <Phone size={18} />
              +998556046343
            </div>

            <div className="h-full flex items-center gap-3 ml-5">
              <button onClick={() => changeLanguage("uz")} className="w-6 h-4 cursor-pointer"><img className="w-full h-full" src={Uzb} alt="Uzb" /></button>
              <button onClick={() => changeLanguage("ru")} className="w-14 h-4 border-x border-[#e1e1e192] px-4 cursor-pointer"><img className="w-full h-full" src={Rus} alt="Rus" /></button>
              <button onClick={() => changeLanguage("en")} className="w-6 h-4 cursor-pointer"><img className="w-full h-full" src={Usa} alt="Usa" /></button>
            </div>
          </div>
        </div>
      </div>

      <div className={`w-full max-sm:hidden transition-all duration-300 ${isScrolled ? "bg-[#163c6d]/90 backdrop-blur-md shadow-lg py-3" : "py-5 bg-transparent"}`}>
        <div className={`container flex items-center justify-between border-b-2 border-[#fff6] ${isScrolled ? "pb-0 border-none" : "pb-5"}`}>
          <div className="flex items-center gap-2">
            <img className="w-14 h-11 md:w-16 md:h-13" src={Logo} alt="" />
            <div className="text-white flex flex-col leading-[80%] text-[22px] text-shadow-[2px_2px_10px_#0009]"><p className="font-bold text-xl max-xl:text-lg">Khiva</p> <span className="text-xl max-xl:text-lg mt-[-5px]">Museum</span></div>
          </div>
          
          <nav className="hidden lg:flex gap-6 items-center">
            {MenuData.map((item) => {
              if (item.param) {
                return (
                  <div key={item.id} className="relative group py-2">
                    <div className="text-[15px] max-xl:text-[12px] text-white font-[600] flex items-center gap-1 cursor-pointer py-1">
                      {t(item.label)} 
                      <ChevronDown size={16} className="transition-transform duration-200 group-hover:rotate-180" />
                    </div>

                    <div className="absolute top-full left-0 hidden group-hover:flex flex-col bg-[#fff] bg-opacity-95 backdrop-blur-md shadow-lg py-2 min-w-[150px]">
                      {item.param.map((subItem) => (
                        <NavLink 
                          key={subItem.pId} 
                          to={subItem.path} 
                          className={({ isActive }) => 
                            `px-4 py-2 text-sm text-[#000] transition-colors hover:bg-gray-100 ${
                              isActive ? "bg-gray-200 font-bold border-l-4 border-[#286dc0]" : ""
                            }`
                          }
                        >
                          {t(subItem.label)} 
                        </NavLink>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <NavLink key={item.id} to={item.path} end={item.path === "/"} 
                  className={({ isActive }) => 
                    `text-[15px] max-xl:text-[12px] text-white text-shadow-[2px_2px_10px_#000] font-[600] py-2 relative after:absolute after:bottom-[2px] after:left-0 after:w-0 after:h-[2px] after:bg-white after:transition-all hover:after:w-full ${
                      isActive ? "after:w-full" : ""
                    }`
                  }
                >
                  {t(item.label)} 
                </NavLink>
              );
            })}
          </nav>

          <div className="h-full flex items-center">
            <button className="flex items-center justify-center gap-2 px-4 h-10 max-xl:px-3 bg-[#fff2] backdrop-blur-[5px] border border-[#fff9] rounded-l-full font-semibold text-white text-sm md:text-base">
              {t("buy_ticket")} 
              <Icon height={'20px'} icon="fluent:ticket-diagonal-28-regular" />
            </button>
            <button className="h-10 max-xl:px-2 px-3 text-white bg-[#fff2] backdrop-blur-[5px] border border-[#fff9] rounded-r-lg flex items-center justify-center"><User /></button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header