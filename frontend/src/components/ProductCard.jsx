import { Link } from "react-router-dom";

// Helper: build the correct image URL
function getImageUrl(imageName) {
  if (!imageName) return "https://via.placeholder.com/300x150?text=No+Image";
  // If already a full URL (from allListings controller), use as-is
  if (imageName.startsWith("http")) return imageName;
  // Otherwise prefix the uploads path
  return `/uploads/${imageName}`;
}

const CONDITION_BADGE = {
  New: "success",
  Good: "warning",
  Poor: "danger",
};

const STATUS_BADGE = {
  Available: "primary",
  Sold: "secondary",
};

function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={getImageUrl(product.imageName)}
        alt={product.itemName}
        className="card-img-top"
        style={{ height: "160px", objectFit: "cover" }}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x150?text=No+Image";
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={product.itemName}>
          {product.itemName}
        </h5>
        <p className="card-text text-muted small flex-grow-1">
          {product.description?.substring(0, 90) || "No description"}
          {product.description?.length > 90 ? "…" : ""}
        </p>

        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="fw-bold text-success fs-5">₹{product.price}</span>
          <span className={`badge bg-${CONDITION_BADGE[product.condition] || "secondary"}`}>
            {product.condition}
          </span>
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <span className={`badge bg-${STATUS_BADGE[product.status] || "secondary"}`}>
            {product.status}
          </span>
          <Link
            to={`/products/${product._id}`}
            className="btn btn-sm btn-dark"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
