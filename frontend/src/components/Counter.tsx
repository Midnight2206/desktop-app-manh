import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { increment, decrement, reset } from "../store/slices/counterSlice";

export default function Counter() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Counter Demo
      </h2>

      <div className="text-center mb-6">
        <p className="text-5xl font-bold text-blue-600">{count}</p>
      </div>

      <div className="flex gap-4 mb-4">
        <button
          onClick={() => dispatch(decrement())}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          − Decrease
        </button>
        <button
          onClick={() => dispatch(increment())}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          + Increase
        </button>
      </div>

      <button
        onClick={() => dispatch(reset())}
        className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        Reset
      </button>

      <p className="text-xs text-gray-500 mt-4 text-center">
        This counter is managed with Redux Toolkit
      </p>
    </div>
  );
}
