import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosClient from "../apiClient";
import ProductCard from "../components/ProductCard";

function SearchResult() {
  const { searchKey } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getSearchData() {
    try {
      setLoading(true);
      const res = await axiosClient.get("/listing");
      const data = res.data;
      const key = decodeURIComponent(searchKey).toLowerCase();
      const filtered = data.filter(
        (p) =>
          p.itemName?.toLowerCase().includes(key) ||
          p.description?.toLowerCase().includes(key) ||
          p.category?.toLowerCase().includes(key)
      );
      setProducts(filtered);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getSearchData();
  }, [searchKey]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Searching…</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-bold mb-0">
          Results for &ldquo;{decodeURIComponent(searchKey)}&rdquo;{" "}
          <span className="text-muted fw-normal fs-6">
            ({products.length} found)
          </span>
        </h5>
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          ← All Listings
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No products found</h4>
          <p>Try a different search term.</p>
          <Link to="/" className="btn btn-dark">
            Browse All
          </Link>
        </div>
      ) : (
        <div className="row g-3">
          {products.map((p) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={p._id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default SearchResult;
