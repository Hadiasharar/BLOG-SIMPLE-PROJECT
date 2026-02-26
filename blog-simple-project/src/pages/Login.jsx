import { useLocation, useNavigate } from "react-router-dom";

function Login({ onLogin }) {
    const navigate = useNavigate();


    const location = useLocation();

    const from = location.state?.from?.pathname || "/dashboard";

    function handleLogin() {
        onLogin();
        navigate(from, { replace: true });
    }

    return (
        <div className="row justify-content-center">
            <div className="col-md-5">
                <div className="card border-0 shadow-sm">
                    <div className="card-body p-5 text-center">
                        <div className="fs-1 mb-3">🔐</div>
                        <h2 className="fw-bold mb-2">Welcome Back!</h2>
                        <p className="text-muted mb-4">
                            Click the button below to simulate authentication and access the dashboard.
                        </p>

                        {from !== "/dashboard" && (
                            <div className="alert alert-warning border-0 mb-4">
                                🔒 You must log in to access <strong>{from}</strong>
                            </div>
                        )}

                        <button className="btn btn-primary w-100 py-2 fw-bold" onClick={handleLogin}>
                            Login →
                        </button>
                    </div>
                </div>

                
            </div>
        </div>
    )
}

export default Login;