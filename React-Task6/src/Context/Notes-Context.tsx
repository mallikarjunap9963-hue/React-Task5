import { createContext, useReducer } from "react";

const NotesContext = createContext(null);

const initialState = {
  notes: [],
  activeNoteId: null
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_NOTE":
      return {
        ...state,
        notes: [...state.notes, action.payload]
      };

    case "EDIT_NOTE":
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? action.payload : note
        )
      };

    case "DELETE_NOTE":
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload)
      };

    case "SET_ACTIVE_NOTE":
      return {
        ...state,
        activeNoteId: action.payload
      };

    default:
      return state;
  }
}

export function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
}

export default NotesContext;