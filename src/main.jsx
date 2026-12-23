import "./index.css";
import Home from "./pages/Home";
import Layout from "./layout/Layout";
import ToolPage from "./pages/ToolPage";
import ToolsPage from "./pages/ToolsPage";
import CategoryPage from "./pages/CategoryPage";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/tool/:toolName",
        element: <ToolPage />
      },
      {
        path: "/tools",
        element: <ToolsPage />
      },
      {
        path: "/category/:categorySlug",
        element: <CategoryPage />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  
  <RouterProvider router={router} />
)
