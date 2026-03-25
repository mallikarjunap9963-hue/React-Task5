import { createContext, useReducer } from "react";

const FileContext = createContext(null);

const initialState = {
  files: [],
  progress: 0
};

function reducer(state, action) {
  switch (action.type) {

    case "ADD_FILE":
      return {
        ...state,
        files: [...state.files, action.payload]
      };

    case "REMOVE_FILE":
      return {
        ...state,
        files: state.files.filter(f => f !== action.payload)
      };

    case "CLEAR_FILES":
      return {
        files: [],
        progress: 0
      };

    case "SET_PROGRESS":
      return {
        ...state,
        progress: action.payload
      };

    default:
      return state;
  }
}

export function FileProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FileContext.Provider value={{ state, dispatch }}>
      {children}
    </FileContext.Provider>
  );
}

export default FileContext;