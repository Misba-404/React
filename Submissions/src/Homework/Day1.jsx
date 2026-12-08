import { useState } from "react";

function Day1() {
  const foods = ["Biriyani", "Pizza", "Burger", "Shawarma"];

  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  return (
    <div>
      <h2>My Favorite Foods</h2>

      <ul className="list-group my-4">
        {foods.map((food) => (
          <li
            key={food}
            className="list-group-item d-flex justify-content-between"
          >
            {food}

            <button
              className="btn btn-danger btn-sm"
              onClick={() => setMessage(`I love ${food}!`)}
            >
              Love
            </button>
          </li>
        ))}
      </ul>

      <p className="alert alert-info">{message}</p>
    </div>
  );
}

export default Day1;