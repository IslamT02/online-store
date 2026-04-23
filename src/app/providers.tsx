import { RouterProvider } from "react-router-dom"
import { browserRouter } from "./router"

export const Providers = () => {
    return <>
        <RouterProvider router={browserRouter} />
    </>
}