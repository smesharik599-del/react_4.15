

// import Layout from "./components/Layout";
import App from "./App";
import ArticlesPage from "./pages/ArticlesPage";
import ArticlePage from "./pages/ArticlePage";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Products from "./pages/Products";
// import ProductDetails from "./pages/ProductDetails";
import { createBrowserRouter } from 'react-router';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,

    children: [
      {
        index: true,
        element: <ArticlesPage />,
      },

      {
        path: "articles",
        element: <ArticlesPage  />,
      },

      {
        path: "articles/:slug",
        element: <ArticlePage  />,
      },
    ],
  },
]);

export default router;