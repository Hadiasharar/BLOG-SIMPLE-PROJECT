export default function Dashboard() {
    return (
        <div>
            
            <h2 className="fw-bold mb-4">📊 Dashboard</h2>

            <div className="alert alert-success border-0 shadow-sm mb-4">
                🎉 Welcome back! You are logged in.
           
            </div>


            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm text-center p-4">
                        <h1 className="text-primary fw-bold">3</h1>
                        <p className="text-muted mb-0">Total Posts</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm text-center p-4">
                        <h1 className="text-success fw-bold">12</h1>
                        <p className="text-muted mb-0">Total Views</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm text-center p-4">
                        <h1 className="text-warning fw-bold">5</h1>
                        <p className="text-muted mb-0">Comments</p>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm mt-4">
                <div className="card-body">
                    <h5 className="fw-bold mb-3">Recent Posts</h5>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">📝 React Router Basics</li>
                        <li className="list-group-item">📝 URL Params in React Router</li>
                        <li className="list-group-item">📝 Protected Routes Concept</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}