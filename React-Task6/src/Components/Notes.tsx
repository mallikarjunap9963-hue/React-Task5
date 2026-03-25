import { useContext, useState } from "react";
import NotesContext from "../Context/Notes-Context";

export default function Notes() {
  const { state, dispatch } = useContext(NotesContext);
  const [text, setText] = useState("");

  const addNote = () => {
    dispatch({
      type: "ADD_NOTE",
      payload: { id: Date.now(), text }
    });
    setText("");
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h2 className="text-xl mb-2">Notes</h2>

      <div className="flex gap-2 mb-2">
        <input className="border p-2 w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="bg-green-500 text-white px-3"
          onClick={addNote}>
          Add
        </button>
      </div>

      {state.notes.map(note => (
        <div key={note.id}
          className={`p-2 mb-2 rounded ${state.activeNoteId === note.id ? "bg-blue-100" : "bg-gray-100"}`}>
          
          <p onClick={() =>
            dispatch({ type: "SET_ACTIVE_NOTE", payload: note.id })
          }>
            {note.text}
          </p>

          <button onClick={() =>
            dispatch({ type: "DELETE_NOTE", payload: note.id })
          }>❌</button>
        </div>
      ))}
    </div>
  );
}