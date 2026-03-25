import { createContext, useReducer } from "react";

const MenuContext = createContext(null);

const initialState = {
  isMenuOpen: false
};

function reducer(state, action) {
  switch (action.type) {
    case "OPEN_MENU":
      return { isMenuOpen: true };

    case "CLOSE_MENU":
      return { isMenuOpen: false };

    case "TOGGLE_MENU":
      return { isMenuOpen: !state.isMenuOpen };

    default:
      return state;
  }
}

export function MenuProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <MenuContext.Provider value={{ state, dispatch }}>
      {children}
    </MenuContext.Provider>
  );
}

export default MenuContext;