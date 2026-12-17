import { Outlet, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import { getUser } from "./utils/storage";

function App() {
  const loggedInUser = getUser();

  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      <Navbar />

      <Outlet />
    </div>
  );
}

export default App;
