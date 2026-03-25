import { useContext } from "react";
import PaginationContext from "../Context/Pagination-Context";

export default function Pagination() {
  const { state, dispatch } = useContext(PaginationContext);

  return (
    <div className="bg-white p-4 rounded-2xl shadow text-center">
      <h2>Page: {state.page}</h2>

      <div className="flex justify-center gap-2 mt-2">
        <button onClick={() => dispatch({ type: "PREV_PAGE" })}>Prev</button>
        <button onClick={() => dispatch({ type: "NEXT_PAGE" })}>Next</button>
      </div>

      <input
        type="number"
        placeholder="Go to page"
        className="border mt-2 p-1"
        onChange={(e) =>
          dispatch({ type: "SET_PAGE", payload: Number(e.target.value) })
        }
      />
    </div>
  );
}