import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Project from "./components/Project";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/:category/:file", element: <Project /> },
]);

export default router;
