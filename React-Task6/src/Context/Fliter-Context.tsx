import { createContext, useReducer } from "react";

const FilterContext = createContext(null);

const initialState = {
  showFilters: false,
  filters: {}
};

function reducer(state, action) {
  switch (action.type) {
    case "SHOW_FILTERS":
      return { ...state, showFilters: true };

    case "HIDE_FILTERS":
      return { ...state, showFilters: false };

    case "TOGGLE":
      return { ...state, showFilters: !state.showFilters };

    case "SET_FILTERS":
      return { ...state, filters: action.payload };

    case "RESET_FILTERS":
      return { showFilters: false, filters: {} };

    default:
      return state;
  }
}

export function FilterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FilterContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterContext.Provider>
  );
}

export default FilterContext;