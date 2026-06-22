import { createContext } from "react";
import type { LanguageContextType } from "~/types/language-selector";

export const LanguageContext = createContext<LanguageContextType | null>(null);
