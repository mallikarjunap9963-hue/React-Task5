import { useContext } from "react";
import FavoritesContext from "../Context/Favourties-Context";

export default function Favorites() {
  const { state, dispatch } = useContext(FavoritesContext);

  const id = 1;
  const liked = state.favorites.includes(id);

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <button
        className="px-3 py-1 bg-pink-500 text-white"
        onClick={() =>
          dispatch({ type: liked ? "UNLIKE" : "LIKE", payload: id })
        }
      >
        {liked ? "Unlike" : "Like"}
      </button>

      <p>Total: {state.favorites.length}</p>
    </div>
  );
}