import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { getList, isValidUrl } from "@/utils/storage";

function RedirectUrl() {
  const { id } = useParams();

  const urls = getList("urls") || [];

  const url = urls.find((url) => url.id === id);

  const destination = url ? url.originalUrl : "";

  useEffect(() => {
    if (destination && isValidUrl(destination)) {
      window.location.replace(destination);
    }
  }, [destination]);

  if (!destination || !isValidUrl(destination)) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center gap-4">

        <h1 className="text-3xl font-bold">
          URL Not Found
        </h1>

        <p>This short URL does not exist or is invalid.</p>

        <Link to="/dashboard" className="underline">
          Go to Dashboard
        </Link>

      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      Redirecting...
    </div>
  );
}

export default RedirectUrl;