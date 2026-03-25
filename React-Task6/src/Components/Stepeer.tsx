import { useContext } from "react";
import StepperContext from "../Context/Stepper-Context";

export default function Stepper() {
  const { state, dispatch } = useContext(StepperContext);

  return (
    <div className="bg-white p-4 rounded-xl shadow text-center">
      <h2>Step: {state.step}</h2>

      <button onClick={() => dispatch({ type: "PREV_STEP" })}>
        Back
      </button>

      <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
        Next
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  );
}