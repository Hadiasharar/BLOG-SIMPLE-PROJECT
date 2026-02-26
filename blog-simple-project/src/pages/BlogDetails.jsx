import { useNavigate, useParams } from "react-router-dom";
import { getPost } from "../data/data";


export default function BlogDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const post = getPost(id);

    if (!post) {

        return (

            <div className="text-center py-5">
                <h2 className="text-danger">404 - Post Not Found</h2>
                <p className="text-muted">The post you're looking for doesn't exist.</p>
                <button className="btn btn-primary" onClick={() => navigate("/blog")}>
                    ← Back to Blog
                </button>
            </div>
        )
    }

    return (
        <div className="row justify-content-center">

            <div className="col-md-8">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-5">
                        <span className="badge bg-primary mb-3">{post.category}</span>
                        <h1 className="fw-bold mb-2">{post.title}</h1>
                            <div className="d-flex gap-3 text-muted mb-4">
                            <small>📅 {post.date}</small>
                            <small>✍️ {post.author}</small>
                            </div>
                        <hr/>
                        <p className="lead">{post.description}</p>
                    </div>
                    <div className="card-footer bg-white border-0 p-4">
                        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
                            ← Back
                        </button>
                    </div>
                </div>
            </div>

            
        </div>
    )
}