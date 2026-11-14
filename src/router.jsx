

// import Layout from "./components/Layout";
import App from "./App";
import ArticlesPage from "./pages/ArticlesPage";
import ArticlePage from "./pages/ArticlePage";
import SignUpPage from "./pages/SignUpPage";
// import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import SignInPage from "./pages/SignInPage";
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
      {
        path: 'sign-up',
        element: <SignUpPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: 'sign-in',
        element: <SignInPage />,
      }
    ],
  },
]);

export default router;