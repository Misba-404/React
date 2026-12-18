import { useState } from "react";
import ReactPaginateModule from "react-paginate";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import generateId from "@/utils/generateId";
import { getList, saveList, getUser, isValidUrl } from "@/utils/storage";

const ReactPaginate =
  ReactPaginateModule.default || ReactPaginateModule;

function Dashboard() {
  const [urls, setUrls] = useState(() => getList("urls"));
  const [title, setTitle] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const loggedInUser = getUser();

  const myUrls = (urls || []).filter(
    (url) => url.userId === loggedInUser
  );

  // Clear form

  function resetForm() {
    setTitle("");
    setOriginalUrl("");
    setEditingId(null);
  }

  // Select URL for editing

  function handleEditItem(url) {
    setEditingId(url.id);
    setTitle(url.title);
    setOriginalUrl(url.originalUrl);
  }

  // Add or update URL

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !isValidUrl(originalUrl.trim())) {
      toast.error("Enter a title and valid URL");
      return;
    }

    if (editingId === null && myUrls.length >= 5) {
      toast.error("You can only add 5 URLs");
      return;
    }

    try {
      let updatedUrls;

      if (editingId !== null) {
        updatedUrls = urls.map((url) => {
          if (
            url.id === editingId &&
            url.userId === loggedInUser
          ) {
            return {
              ...url,
              title: title.trim(),
              originalUrl: originalUrl.trim(),
            };
          }

          return url;
        });
      } else {
        const newUrl = {
          id: generateId(urls),
          userId: loggedInUser,
          title: title.trim(),
          originalUrl: originalUrl.trim(),
          addedTime: new Date().toISOString(),
        };

        updatedUrls = [...urls, newUrl];
      }

      saveList("urls", updatedUrls);
      setUrls(updatedUrls);

      toast.success(
        editingId ? "URL updated successfully" : "URL shortened successfully"
      );

      resetForm();
      setPage(0);
    } catch (error) {
      toast.error(error.message || "Unable to save URL");
    }
  }

  // Delete URL

  function handleDelete(id) {
    try {
      const updatedUrls = urls.filter(
        (url) => !(url.id === id && url.userId === loggedInUser)
      );

      saveList("urls", updatedUrls);
      setUrls(updatedUrls);
      setPage(0);

      if (editingId === id) {
        resetForm();
      }

      toast.success("URL deleted successfully");
    } catch {
      toast.error("Unable to delete URL");
    }
  }

  // Copy short URL

  async function handleCopy(id) {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/${id}`
      );

      toast.success("Copied to clipboard");
    } catch {
      toast.error("Unable to copy URL");
    }
  }

  // Search

  const query = search.trim().toLowerCase();

  const filteredUrls = myUrls.filter(
    (url) =>
      url.title.toLowerCase().includes(query) ||
      url.originalUrl.toLowerCase().includes(query) ||
      `${window.location.origin}/${url.id}`.toLowerCase().includes(query)
  );

  // Pagination

  const limit = 2;
  const totalPages = Math.ceil(filteredUrls.length / limit);

  const displayedUrls = filteredUrls.slice(
    page * limit,
    (page + 1) * limit
  );

  if (urls === null) {
    return (
      <p className="p-6 text-center text-destructive">
        Unable to read saved URLs
      </p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      <h1 className="text-3xl font-bold">My Links</h1>

      {/* URL Usage */}

      <Card>
        <CardHeader>
          <CardTitle>URL Usage: {myUrls.length} / 5</CardTitle>
        </CardHeader>

        <CardContent>
          <Progress value={(myUrls.length / 5) * 100} />

          <p className="mt-2 text-sm text-muted-foreground">
            {5 - myUrls.length} URLs remaining
          </p>
        </CardContent>
      </Card>

      {/* Add and Edit Form */}

      <Card>
        <CardHeader>
          <CardTitle>
            {editingId ? "Edit URL" : "Create Short URL"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Enter title"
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
                placeholder="https://example.com"
                value={originalUrl}
                onChange={(event) => setOriginalUrl(event.target.value)}
                required
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editingId ? "Save Changes" : "Shorten URL"}
              </Button>

              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                >
                  Cancel
                </Button>
              )}
            </div>

          </form>
        </CardContent>
      </Card>

      {/* Search */}

      <div className="flex gap-2">
        <Input
          placeholder="Search title or URL..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
        />

        <Button
          variant="outline"
          onClick={() => {
            setSearch("");
            setPage(0);
          }}
        >
          Reset
        </Button>
      </div>

      {/* URL Listing */}

      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Original URL</TableHead>
                <TableHead>Short URL</TableHead>
                <TableHead>Added Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {displayedUrls.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    No URLs found
                  </TableCell>
                </TableRow>
              )}

              {displayedUrls.map((url) => (
                <TableRow key={url.id}>

                  <TableCell>{url.title}</TableCell>

                  <TableCell>
                    <div
                      className="max-w-48 truncate"
                      title={url.originalUrl}
                    >
                      {url.originalUrl}
                    </div>
                  </TableCell>

                  <TableCell>
                    <a
                      href={`/${url.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      {window.location.origin}/{url.id}
                    </a>
                  </TableCell>

                  <TableCell>
                    {new Date(url.addedTime).toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <div className="flex gap-2">

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCopy(url.id)}
                      >
                        Copy
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditItem(url)}
                      >
                        Edit
                      </Button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="destructive">
                            Delete
                          </Button>
                        </AlertDialogTrigger>

                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Delete URL?
                            </AlertDialogTitle>

                            <AlertDialogDescription>
                              Are you sure you want to delete this URL?
                            </AlertDialogDescription>
                          </AlertDialogHeader>

                          <AlertDialogFooter>
                            <AlertDialogCancel>
                              Cancel
                            </AlertDialogCancel>

                            <AlertDialogAction
                              onClick={() => handleDelete(url.id)}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>

                    </div>
                  </TableCell>

                </TableRow>
              ))}

            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}

      {totalPages > 1 && (
        <ReactPaginate
          previousLabel="Previous"
          nextLabel="Next"
          pageCount={totalPages}
          forcePage={page}
          onPageChange={(event) => setPage(event.selected)}
          containerClassName="flex justify-center items-center gap-2"
          pageLinkClassName="block border rounded-md px-3 py-2 cursor-pointer"
          previousLinkClassName="block border rounded-md px-3 py-2 cursor-pointer"
          nextLinkClassName="block border rounded-md px-3 py-2 cursor-pointer"
          activeLinkClassName="bg-primary text-primary-foreground"
          disabledClassName="opacity-40 pointer-events-none"
        />
      )}

    </div>
  );
}

export default Dashboard;