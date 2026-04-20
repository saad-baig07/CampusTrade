import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosClient from "../apiClient";

function getImageUrl(imageName) {
  if (!imageName) return "https://via.placeholder.com/600x400?text=No+Image";
  if (imageName.startsWith("http")) return imageName;
  return `/uploads/${imageName}`;
}

const CONDITION_BADGE = {
  New: "success",
  Good: "warning",
  Poor: "danger",
};

const STATUS_BADGE = {
  Available: "primary",
  Sold: "danger",
};

function ProductDetails() {
  const { pid } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getProduct() {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosClient.get(`/listing/${pid}`);
      setProduct(res.data);
    } catch (err) {
      console.error(err);
      setError("Could not load this listing. It may not exist.");
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProduct();
  }, [pid]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-5">
        <div className="alert alert-danger">{error || "Product not found."}</div>
        <Link to="/" className="btn btn-dark mt-2">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="btn btn-outline-secondary btn-sm mb-3">
        ← Back
      </Link>
      <div className="row g-4">
        <div className="col-md-6">
          <img
            src={getImageUrl(product.imageName)}
            alt={product.itemName}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "420px", objectFit: "cover", width: "100%" }}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/600x400?text=No+Image";
            }}
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">{product.itemName}</h2>

          <div className="mb-2">
            <span
              className={`badge bg-${STATUS_BADGE[product.status] || "secondary"} me-2`}
            >
              {product.status}
            </span>
            <span
              className={`badge bg-${CONDITION_BADGE[product.condition] || "secondary"}`}
            >
              {product.condition}
            </span>
          </div>

          <h3 className="text-success fw-bold mb-3">₹{product.price}</h3>

          <p className="text-muted">{product.description}</p>

          <table className="table table-bordered table-sm">
            <tbody>
              <tr>
                <th>Category</th>
                <td>{product.category}</td>
              </tr>
              <tr>
                <th>Condition</th>
                <td>{product.condition}</td>
              </tr>
              <tr>
                <th>Status</th>
                <td>{product.status}</td>
              </tr>
            </tbody>
          </table>

          {product.owner && (
            <div className="card border-0 bg-light p-3 mt-3">
              <h5 className="fw-semibold mb-2">Seller Info</h5>
              <p className="mb-1">
                <strong>Name:</strong> {product.owner.name}
              </p>
              <p className="mb-1">
                <strong>Mobile:</strong>{" "}
                <a href={`tel:${product.owner.mobile}`}>
                  {product.owner.mobile}
                </a>
              </p>
              <p className="mb-0">
                <strong>Email:</strong>{" "}
                <a href={`mailto:${product.owner.email}`}>
                  {product.owner.email}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
