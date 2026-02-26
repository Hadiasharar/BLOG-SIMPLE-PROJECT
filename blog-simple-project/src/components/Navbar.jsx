import { NavLink } from 'react-router-dom';

const linkClass = ({isActive}) => 
    "nav-link px-3 " + (isActive ? "fw-bold text-primary border-bottom border-primary border-2" : "text-secondary")

export default function Navbar({ isAuth }) {
    return (
        <nav className="navbar navbar-expand bg-white shadow-sm border-bottom sticky-top">
            <div className="container">
                <span className="navbar-brand fw-bold fs-4 text-primary">
                    📝 Simple Blog
                </span>

                <div className="navbar-nav mx-auto">
                    <NavLink className={linkClass} to="/">Home</NavLink>
                    <NavLink className={linkClass} to="/blog">Blog</NavLink>
                    <NavLink className={linkClass} to="/dashboard">Dashboard</NavLink>
                    <NavLink className={linkClass} to="/login">Login</NavLink>
                </div>

                <span className={`badge ${isAuth ? "bg-success" : "bg-secondary"}`}>
                    {isAuth ? "✅ Logged In" : "🔒 Logged Out"}
                </span>
            </div>
        </nav>
    )
}