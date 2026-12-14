import { createBrowserRouter } from "react-router-dom";
import Sample from "./components/Sample";
import ListPosts from "./components/ListPost";
import CreatePost from "./components/CreatePost";

const router = createBrowserRouter([
  { path: "", element: <Sample /> },
  { path: "/blogs/posts", element: <ListPosts /> },
  { path: "blog/posts/create", element: <CreatePost /> },
]);

export default router;
