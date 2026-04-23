import Home from "@/pages/Home";
import Products from "@/pages/Products";
import { ROUTES } from "@/shared/config/routes";
import { createBrowserRouter } from "react-router-dom";
import Layout from "@/components/Layout";

const routes = [
    { path: ROUTES.HOME, element: <Home /> },
    { path: ROUTES.PRODUCTS, Element: <Products /> }
]

export const browserRouter = createBrowserRouter([
    {
        element: <Layout />,
        children: routes,
    }
])