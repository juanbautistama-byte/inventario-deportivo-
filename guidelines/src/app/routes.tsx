import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Users from "./pages/Users";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: "inventory",
        Component: Inventory,
      },
      {
        path: "inventory/add",
        Component: AddProduct,
      },
      {
        path: "inventory/edit/:id",
        Component: EditProduct,
      },
      {
        path: "users",
        Component: Users,
      },
    ],
  },
]);
