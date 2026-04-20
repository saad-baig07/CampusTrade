import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold text-muted">404</h1>
      <h3 className="mb-3">Page Not Found</h3>
      <p className="text-muted mb-4">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn btn-dark">
        ← Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
