import { useContext } from "react";
import FilterContext from "../Context/Fliter-Context";

export default function Filter() {
  const { state, dispatch } = useContext(FilterContext);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <button
        className="bg-purple-500 text-white px-2"
        onClick={() => dispatch({ type: "TOGGLE" })}
      >
        Toggle Filters
      </button>

      {state.showFilters && (
        <div className="mt-2">
          <p>Filters Active</p>

          <button
            className="bg-red-400 px-2 mt-2"
            onClick={() => dispatch({ type: "RESET_FILTERS" })}
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}