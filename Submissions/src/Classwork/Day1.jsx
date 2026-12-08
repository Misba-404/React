import { useState } from "react";

function Day1() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <h2>Counter App</h2>

      <h1 className="my-4">{count}</h1>

      <button
        className="btn btn-primary mr-2"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

      <button
        className="btn btn-danger mr-2"
        onClick={() => setCount(count - 1)}
      >
        Decrement
      </button>

      <button
        className="btn btn-secondary"
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
}

export default Day1;