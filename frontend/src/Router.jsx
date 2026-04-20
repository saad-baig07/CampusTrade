import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import SearchResult from "./pages/SearchResult";
import AddListing from "./pages/AddListing";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/products/search/:searchKey", element: <SearchResult /> },
      { path: "/products/:pid", element: <ProductDetails /> },
      { path: "/add-listing", element: <AddListing /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
