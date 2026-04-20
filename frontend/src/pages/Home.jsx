import { useEffect, useState } from "react";
import axiosClient from "../apiClient";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getProducts() {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosClient.get("/listing");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load listings. Make sure the backend is running.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
        <p className="mt-2 text-muted">Loading listings…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center" role="alert">
        {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-5">
        <h3 className="text-muted">No listings yet</h3>
        <p>Be the first to sell something!</p>
      </div>
    );
  }

  return (
    <>
      <h4 className="mb-3 fw-bold">All Listings</h4>
      <div className="row g-3">
        {products.map((p) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={p._id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
