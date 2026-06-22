import { LanguageContext } from "~/stores/context";
import Footer from "./footer";
import Header from "./header";
import { useContext, useEffect } from "react";
import { translations } from "~/hardcode/translations";
export default function Main() {
  const {
    state: { language },
  } = useContext(LanguageContext)!;
  useEffect(() => {
    document.documentElement.dir =
      language === "fa" || language === "ar" ? "rtl" : "ltr";
  }, [language]);
  return (
    <div>
      <Header />
      <div className="relative top-0 left-0 right-0 text-[rgba(255,255,255,0.9)]">
        <div className="h-screen">
          <img
            className="w-full h-full object-cover"
            src="https://www.apple.com/v/airpods-pro/s/images/overview/variant/noise_static__b48uju33mp0i_large_2x.jpg"
            alt="AirPods"
          />
        </div>
        <div className="absolute bottom-50 left-10 right-10 text-3xl">
          <h1 className="font-bold text-4xl pb-2">
            {translations[language].title}
          </h1>
          <p>{translations[language].discript}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
