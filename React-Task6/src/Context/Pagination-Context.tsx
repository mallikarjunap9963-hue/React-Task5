import { createContext, useReducer } from "react";

const PaginationContext = createContext(null);

const initialState = {
  page: 1,
  perPage: 10
};

function reducer(state, action) {
  switch (action.type) {
    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };

    case "PREV_PAGE":
      return { ...state, page: state.page - 1 };

    case "SET_PAGE":
      return { ...state, page: action.payload };

    case "SET_PER_PAGE":
      return { ...state, perPage: action.payload };

    default:
      return state;
  }
}

export function PaginationProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <PaginationContext.Provider value={{ state, dispatch }}>
      {children}
    </PaginationContext.Provider>
  );
}

export default PaginationContext;