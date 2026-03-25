import { useContext } from "react";
import FileContext from "../Context/Fileupload-Context";

export default function FileUpload() {
  const { state, dispatch } = useContext(FileContext);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    files.forEach((file) => {
      dispatch({ type: "ADD_FILE", payload: file.name });
    });

    // simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      dispatch({ type: "SET_PROGRESS", payload: progress });

      if (progress >= 100) clearInterval(interval);
    }, 200);
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
      
      <h2 className="text-xl font-bold mb-3 text-gray-700">
        📁 File Upload
      </h2>

      {/* Upload Input */}
      <input
        type="file"
        multiple
        className="mb-3"
        onChange={handleFileChange}
      />

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
        <div
          className="bg-green-500 h-4 rounded-full transition-all"
          style={{ width: `${state.progress}%` }}
        ></div>
      </div>

      <p className="text-sm mb-3 text-gray-600">
        Progress: {state.progress}%
      </p>

      {/* File List */}
      <ul className="space-y-2">
        {state.files.map((file, i) => (
          <li
            key={i}
            className="flex justify-between items-center bg-gray-100 p-2 rounded"
          >
            <span>{file}</span>

            <button
              className="text-red-500"
              onClick={() =>
                dispatch({ type: "REMOVE_FILE", payload: file })
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        <button
          className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={() => dispatch({ type: "CLEAR_FILES" })}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}