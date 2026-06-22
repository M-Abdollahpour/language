import { useContext } from "react";
import { LanguageContext } from "~/stores/context";
import { translations } from "~/hardcode/translations";
import type { Language } from "~/types/language-selector";

export default function HeaderItem() {
  const {
    state: { language },
    dispatch,
  } = useContext(LanguageContext)!;
  return (
    <>
      {translations[language].apple.map((item) => (
        <li
          key={item.id}
          className="cursor-pointer hover:text-[rgba(255,255,255,.6)] transition-all duration-200"
        >
          <span>{item.name}</span>
        </li>
      ))}
      <select
        value={language}
        onChange={(e) =>
          dispatch({
            type: "SET_LANG",
            payload: e.target.value as Language,
          })
        }
        className="bg-black text-white px-2 py-1 rounded"
      >
        <option value="fa">🇮🇷 فارسی</option>
        <option value="en">🇺🇸 English</option>
        <option value="ar">🇸🇦 العربية</option>
        <option value="fr">🇫🇷 Français</option>
      </select>
    </>
  );
}
