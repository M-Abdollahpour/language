import React, { useReducer } from "react";
import { LanguageContext } from "./context";
import { reducer } from "./reducer";

export function ChangeLanguage({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    language: "en",
  });

  return (
    <LanguageContext.Provider value={{ state, dispatch }}>
      {children}
    </LanguageContext.Provider>
  );
}
