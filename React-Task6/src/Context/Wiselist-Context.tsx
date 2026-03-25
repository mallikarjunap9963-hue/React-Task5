import { createContext, useReducer } from "react";

const WishlistContext = createContext(null);

const initialState = {
  wishlist: []
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_WISHLIST":
      return { wishlist: [...state.wishlist, action.payload] };

    case "REMOVE_FROM_WISHLIST":
      return {
        wishlist: state.wishlist.filter(item => item !== action.payload)
      };

    case "CLEAR_WISHLIST":
      return { wishlist: [] };

    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <WishlistContext.Provider value={{ state, dispatch }}>
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistContext;