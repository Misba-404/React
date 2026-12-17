import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { getUser } from "@/utils/storage";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    try {
      localStorage.removeItem("loggedInUser");

      toast.success("Logged out");

      navigate("/login");
    } catch {
      toast.error("Unable to logout");
    }
  }

  return (
    <nav className="border-b px-6 py-4 flex items-center justify-between gap-4">

      <Link to="/dashboard" className="text-xl font-bold">
        ShortLink
      </Link>

      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-sm text-muted-foreground">
          {getUser()}
        </span>

        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

    </nav>
  );
}

export default Navbar;