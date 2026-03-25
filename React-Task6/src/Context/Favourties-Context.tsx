import { createContext, useReducer } from "react";

const FavoritesContext = createContext(null);

const initialState = {
  favorites: []
};

function reducer(state, action) {
  switch (action.type) {
    case "LIKE":
      return { favorites: [...state.favorites, action.payload] };

    case "UNLIKE":
      return {
        favorites: state.favorites.filter(id => id !== action.payload)
      };

    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FavoritesContext.Provider value={{ state, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesContext;