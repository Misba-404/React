import { createBrowserRouter, Navigate } from "react-router-dom";

import App from "./App";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EditUrl from "./pages/EditUrl";
import RedirectUrl from "./pages/RedirectUrl";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <App />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/edit/:id",
        element: <EditUrl />,
      },
    ],
  },
  {
    path: "/:id",
    element: <RedirectUrl />,
  },
  {
    path: "*",
    element: <h1 className="p-6">Page Not Found</h1>,
  },
]);

export default router;
