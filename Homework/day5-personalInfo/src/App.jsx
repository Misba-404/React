import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div className="container mt-4">
      <Navbar />
      <Outlet />
      <h1>SAMPLE </h1>
    </div>
  );
}

export default App;
