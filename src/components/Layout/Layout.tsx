import Header from "@/components/Header"
import Footer from "@/components/Footer"
import style from "./Layout.module.css"
import { Outlet } from "react-router-dom"

export const Layout = () => {
    return (
        <>
            <Header />
            <main className={style.main}>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}