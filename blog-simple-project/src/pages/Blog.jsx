import { Link } from "react-router-dom"
import { posts } from "../data/data"

export default function Blog() {
    return (
        <div>
            <h2 className="fw-bold mb-4">📝 Blog Posts</h2>
            <div className="row g-4">
                {posts.map((p) => (
                    <div key={p.id} className="col-md-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body">
                                <span className="badge bg-primary mb-2">{p.category}</span>
                                <h5 className="card-title fw-bold">{p.title}</h5>
                                <p className="card-text text-muted">{p.description}</p>
                            </div>
                            <div className="card-footer bg-white border-0 d-flex justify-content-between align-items-center">
                                <small className="text-muted">📅 {p.date}</small>
                                <Link to={`/blog/${p.id}`} className="btn btn-sm btn-primary">
                                    View Post →
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}