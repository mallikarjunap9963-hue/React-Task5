import { createContext, useReducer } from "react";

const StepperContext = createContext(null);

const initialState = {
  step: 1
};

function reducer(state, action) {
  switch (action.type) {
    case "NEXT_STEP":
      return { step: state.step + 1 };

    case "PREV_STEP":
      return { step: state.step - 1 };

    case "SET_STEP":
      return { step: action.payload };

    case "RESET":
      return { step: 1 };

    default:
      return state;
  }
}

export function StepperProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StepperContext.Provider value={{ state, dispatch }}>
      {children}
    </StepperContext.Provider>
  );
}

export default StepperContext;