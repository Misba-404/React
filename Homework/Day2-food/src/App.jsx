import { useState } from "react";

function App() {
  const foods = ["Biriyani", "Pizza", "Burger", "Shawarma"];

  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  return (
    <div>
      <h2>My Favorite Foods</h2>

      <ul>
        {foods.map((food, index) => (
          <li key={index}>
            {food}
            <button onClick={() => setMessage(`I love ${food}!`)}>
              Love
            </button>
          </li>
        ))}
      </ul>

      <p>{message}</p>
    </div>
  );
}

export default App;