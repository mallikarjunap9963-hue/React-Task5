import { useContext } from "react";
import MenuContext from "../Context/Menu-Context";

export default function Menu() {
  const { state, dispatch } = useContext(MenuContext);

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <button
        className="bg-indigo-500 text-white px-3 py-1"
        onClick={() => dispatch({ type: "TOGGLE_MENU" })}
      >
        Toggle
      </button>

      {state.isMenuOpen && (
        <ul className="mt-2">
          <li onClick={() => dispatch({ type: "CLOSE_MENU" })}>Home</li>
          <li onClick={() => dispatch({ type: "CLOSE_MENU" })}>About</li>
        </ul>
      )}
    </div>
  );
}