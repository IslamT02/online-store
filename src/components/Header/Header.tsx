import style from "./Header.module.css"
import clsx from "clsx"
import { Link } from "react-router-dom"
import { ROUTES } from "@/shared/config/routes"

export const Header = () => {
    return (
        <header className={style.header}>
            <div className={clsx(style.container, "container")}>
                <Link to={ROUTES.HOME} className={style.logo}>LOGO</Link>
                <nav className={style.menu}>
                    <Link to={ROUTES.HOME} className={style.link}>Home</Link>
                    <Link to={ROUTES.PRODUCTS} className={style.link}>Products</Link>
                    <Link to={ROUTES.CART} className={style.link}>Cart</Link>
                </nav>
            </div>
        </header>
    )
}
