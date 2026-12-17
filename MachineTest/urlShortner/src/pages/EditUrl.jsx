import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { getList, saveList, getUser, isValidUrl } from "@/utils/storage";

function EditUrl() {
  const { id } = useParams();
  const navigate = useNavigate();

  const loggedInUser = getUser();
  const urls = getList("urls");

  const url = (urls || []).find(
    (url) => url.id === id && url.userId === loggedInUser,
  );

  const [title, setTitle] = useState(url ? url.title : "");

  const [originalUrl, setOriginalUrl] = useState(url ? url.originalUrl : "");

  function handleEdit(event) {
    event.preventDefault();

    if (!title.trim() || !originalUrl.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (!isValidUrl(originalUrl.trim())) {
      toast.error("Enter a valid external HTTP or HTTPS URL");
      return;
    }

    try {
      const allUrls = getList("urls");

      if (allUrls === null) {
        toast.error("Unable to read URLs");
        return;
      }

      const existingUrl = allUrls.find(
        (url) => url.id === id && url.userId === loggedInUser,
      );

      if (!existingUrl) {
        toast.error("URL not found");
        return;
      }

      const updatedUrls = allUrls.map((url) =>
        url.id === id && url.userId === loggedInUser
          ? {
              ...url,
              title: title.trim(),
              originalUrl: originalUrl.trim(),
            }
          : url,
      );

      saveList("urls", updatedUrls);

      toast.success("URL updated successfully");

      navigate("/dashboard");
    } catch {
      toast.error("Unable to update URL");
    }
  }

  if (!url) {
    return (
      <div className="p-6 text-center space-y-4">
        <p>URL not found</p>

        <Button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Edit URL</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleEdit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>

              <Input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="originalUrl">Original URL</Label>

              <Input
                id="originalUrl"
                type="url"
                value={originalUrl}
                onChange={(event) => setOriginalUrl(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Short URL</Label>

              <Input value={`${window.location.origin}/${id}`} disabled />
            </div>

            <div className="flex gap-2">
              <Button type="submit">Save Changes</Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default EditUrl;
