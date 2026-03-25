import { createContext, useReducer } from "react";

const ChatContext = createContext(null);

const initialState = {
  selectedUser: null,
  messages: []
};

function reducer(state, action) {
  switch (action.type) {

    // ✅ Select user
    case "SELECT_USER":
      return {
        ...state,
        selectedUser: action.payload
      };

    // ✅ Send message
    case "SEND_MESSAGE":
      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: Date.now(),
            text: action.payload,
            user: state.selectedUser || "Guest"
          }
        ]
      };

    // ✅ Clear chat
    case "CLEAR_CHAT":
      return {
        ...state,
        messages: []
      };

    default:
      return state;
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
}

export default ChatContext;