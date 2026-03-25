import { useContext } from "react";
import AlertContext from "../Context/Alert-Context";

export default function Alert() {
  const context = useContext(AlertContext);

  if (!context) return null;

  const { state, dispatch } = context;

  if (!state.show) return null;

  const color =
    state.type === "success"
      ? "bg-green-200 text-green-800"
      : state.type === "error"
      ? "bg-red-200 text-red-800"
      : state.type === "warning"
      ? "bg-yellow-200 text-yellow-800"
      : "bg-blue-200 text-blue-800";

  return (
    <div className={`${color} p-4 rounded-lg shadow flex justify-between items-center mb-4`}>
      <p className="font-medium">{state.message}</p>

      <button
        className="ml-4 text-lg font-bold"
        onClick={() => dispatch({ type: "HIDE_ALERT" })}
      >
        ❌
      </button>
    </div>
  );
}