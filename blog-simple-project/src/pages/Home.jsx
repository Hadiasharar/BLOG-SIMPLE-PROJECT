import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            {}
            <div className="p-5 mb-4 bg-primary text-white rounded-4 shadow-sm">
                <div className="container py-3">
                    <h1 className="fw-bold display-5">Welcome to Simple Blog 📝</h1>
                    <p className="lead mb-4">
                        A simple web application that uses Routes, Params, Navigation, and Protected Routes.
                    </p>
                    <Link to="/blog" className="btn btn-light fw-bold px-4 me-2">
                        Browse Posts →
                    </Link>
                    <Link to="/login" className="btn btn-outline-light px-4">
                        Login
                    </Link>
                </div>
            </div>

            {}
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="fs-1 mb-3">🗺️</div>
                        <h5 className="fw-bold">React Router</h5>
                        <p className="text-muted">Navigate between pages seamlessly using React Router v6.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="fs-1 mb-3">🔗</div>
                        <h5 className="fw-bold">URL Params</h5>
                        <p className="text-muted">Pass data between routes using dynamic URL parameters.</p>
                    </div>
                </div>

                <div className="col-md-4">

                    <div className="card h-100 border-0 shadow-sm text-center p-4">
                        <div className="fs-1 mb-3">🔒</div>
                        <h5 className="fw-bold">Protected Routes</h5>
                        <p className="text-muted">Secure your pages so only authenticated users can access them.</p>
                    </div>

                </div>
            </div>
            
        </div>

    )
}