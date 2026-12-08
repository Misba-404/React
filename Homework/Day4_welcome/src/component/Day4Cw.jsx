import { useState, useEffect } from "react";

function Day4Cw() {
  const [user, setUser] = useState("Guest");

  useEffect(() => {
    console.log(`User changed to ${user}`);
  }, [user]);

  return (
    <div>
      <h2>Welcome, {user}!</h2>
      <button onClick={() => setUser("Misbah")}>
        Login as Misbah
      </button>
    </div>
  );
}

export default Day4Cw;