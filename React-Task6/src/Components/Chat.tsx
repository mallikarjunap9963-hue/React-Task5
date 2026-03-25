import { useContext, useState } from "react";
import ChatContext from "../Context/Chat-Context";

export default function Chat() {
  const { state, dispatch } = useContext(ChatContext);
  const [msg, setMsg] = useState("");

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="mb-2 font-bold">Chat</h2>

      <button
        className="bg-blue-500 text-white px-2 py-1 mb-2"
        onClick={() =>
          dispatch({ type: "SELECT_USER", payload: "User1" })
        }
      >
        Select User
      </button>

      <div className="flex gap-2">
        <input
          className="border p-2 w-full"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />

        <button
          className="bg-green-500 text-white px-2"
          onClick={() => {
            dispatch({ type: "SEND_MESSAGE", payload: msg });
            setMsg("");
          }}
        >
          Send
        </button>
      </div>

      <button
        className="bg-red-500 text-white px-2 mt-2"
        onClick={() => dispatch({ type: "CLEAR_CHAT" })}
      >
        Clear
      </button>

      <ul className="mt-2">
        {state.messages.map((m) => (
          <li key={m.id}>
            {m.user}: {m.text}
          </li>
        ))}
      </ul>
    </div>
  );
}