import { createContext, useReducer } from "react";

const AlertContext = createContext(null);

const initialState = {
  show: false,
  message: "",
  type: "success"
};

function reducer(state, action) {
  switch (action.type) {
    case "SHOW_ALERT":
      return {
        show: true,
        message: action.payload?.message || "",
        type: action.payload?.type || "success"
      };

    case "HIDE_ALERT":
      return { ...state, show: false };

    default:
      return state;
  }
}

// ✅ VERY IMPORTANT EXPORT
export function AlertProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AlertContext.Provider value={{ state, dispatch }}>
      {children}
    </AlertContext.Provider>
  );
}

export default AlertContext;