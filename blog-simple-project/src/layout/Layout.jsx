import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function Layout({ isAuth }) {
    return (
        <div className="min-vh-100 bg-light">
            <Navbar isAuth={isAuth} />
            <div className="container py-5">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout;