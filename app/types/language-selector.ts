export type Language = "fa" | "en" | "ar" | "fr";
export type State = {
  language: Language;
};
export type Action = {
  type: "SET_LANG";
  payload: Language;
};
export type LanguageContextType = {
  state: State;
  dispatch: React.Dispatch<Action>;
};
export type APPLE = {
  id: string | number;
  name: string;
};
