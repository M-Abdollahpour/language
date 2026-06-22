import type { State, Action } from "./context";
export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_LANG":
      return {
        ...state,
        language: action.payload,
      };
    default:
      return state;
  }
}
