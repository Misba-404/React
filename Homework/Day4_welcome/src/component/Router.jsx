import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "./Login";
import Register from "./Register";
import Aboutus from "./About";
import Dashboard from "./Dashboard";

const router = createBrowserRouter([
  { path: "", element: <App /> },
  { path: "login", element: <Login /> },
  { path: "register", element: <Register /> },
  { path: "aboutus", element: <Aboutus /> },
  { path: "dashboard", element: <Dashboard /> },
  
]);

export default router;
