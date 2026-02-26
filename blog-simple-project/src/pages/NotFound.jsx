import { Link } from "react-router-dom"

function NotFound() {

    return (

           <div className="text-center py-5">
            <div className="display-1 fw-bold text-primary mb-3">404</div>
            <div className="fs-1 mb-3">😕</div>
            <h2 className="fw-bold mb-2">Page Not Found</h2>
            <p className="text-muted mb-4">
                Oops! The page you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/" className="btn btn-primary px-5 py-2 fw-bold">
                ← Go Home
           
            </Link>


        </div>
    )
}

export default NotFound;