import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

/* PAGES */
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

import Main from "./pages/Main";
import AppLayout from "./layout/AppLayout";

import Equipments from "./pages/Equipments";
import Products from "./pages/Products";
import Packaging from "./pages/Packaging";
import Account from "./pages/auth/Account";
import DataLibrary from "./pages/DataLibrary";

import Orders from "./pages/Orders";
import OrderDetails from "./components/OrderDetails";
import UsersCatalog from "./pages/UsersCatalog";

/* =======================
   REACT QUERY
======================= */

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

/* =======================
   ROUTER
======================= */

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },

  {
    path: "/app",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Main />,
      },
      {
        path: "equipments",
        element: <Equipments />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "package",
        element: <Packaging />,
      },
      {
        path: "account",
        element: <Account />,
      },
      {
        path: "data",
        element: <DataLibrary />,
      },

      /* =======================
         ORDERS
      ======================= */

      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "orders/:id",
        element: <OrderDetails />, // 👈 acompanhamento
      },
      {
        path: "catalog",
        element: <UsersCatalog />, // <--- ESTA ROTA PRECISA USAR SEU NOVO COMPONENTE DE CATÁLOGO
      },
    ],
  },
]);

/* =======================
   RENDER
======================= */

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Toaster richColors position="top-right" closeButton />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>
  );
}
