import { useEffect } from "react";

function Day4Hw() {
  useEffect(() => {
    console.log("Welcome message displayed.");
  }, []);

  return (
    <div>
      <h2>Hello, user! Welcome to our site.</h2>
    </div>
  );
}

export default Day4Hw;