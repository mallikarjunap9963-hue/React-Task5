import { useContext, useState } from "react";
import WishlistContext from "../Context/Wiselist-Context";

export default function Wishlist() {
  const { state, dispatch } = useContext(WishlistContext);
  const [item, setItem] = useState("");

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-bold mb-2">Wishlist</h2>

      <div className="flex gap-2">
        <input
          className="border p-2 w-full"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-3"
          onClick={() => {
            dispatch({ type: "ADD_TO_WISHLIST", payload: item });
            setItem("");
          }}
        >
          Add
        </button>
      </div>

      <ul className="mt-2">
        {state.wishlist.map((w, i) => (
          <li key={i} className="flex justify-between">
            {w}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_WISHLIST", payload: w })
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}