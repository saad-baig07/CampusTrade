import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../apiClient";

const CATEGORIES = [
  "Books",
  "Engineering Equipment",
  "Stationery",
  "Electronics",
  "Sports Equipment",
  "Clothing",
  "Other",
];

const CONDITIONS = ["New", "Good", "Poor"];

// NOTE: owner field requires a valid MongoDB User _id.
// In production, this would come from an auth/login system.
// For now the form has an "Owner ID" field.

function AddListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    itemName: "",
    category: "",
    description: "",
    condition: "",
    price: "",
    status: "Available",
    owner: "",
  });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleImageChange(e) {
    setImage(e.target.files[0] || null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!image) {
      setError("Please select an image.");
      return;
    }

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    data.append("imageName", image);

    try {
      setSubmitting(true);
      await axiosClient.post("/listing", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to create listing. Check all fields."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <h3 className="fw-bold mb-4">Sell an Item</h3>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="mb-3">
            <label className="form-label fw-semibold">Item Name</label>
            <input
              type="text"
              className="form-control"
              name="itemName"
              value={form.itemName}
              onChange={handleChange}
              required
              placeholder="e.g. Engineering Mathematics Textbook"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Category</label>
            <select
              className="form-select"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Category --</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              required
              placeholder="Describe the item…"
            />
          </div>

          <div className="row">
            <div className="col mb-3">
              <label className="form-label fw-semibold">Condition</label>
              <select
                className="form-select"
                name="condition"
                value={form.condition}
                onChange={handleChange}
                required
              >
                <option value="">-- Select --</option>
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col mb-3">
              <label className="form-label fw-semibold">Price (₹)</label>
              <input
                type="number"
                className="form-control"
                name="price"
                min="0"
                value={form.price}
                onChange={handleChange}
                required
                placeholder="0"
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Status</label>
            <select
              className="form-select"
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Owner User ID</label>
            <input
              type="text"
              className="form-control"
              name="owner"
              value={form.owner}
              onChange={handleChange}
              required
              placeholder="MongoDB User _id"
            />
            <div className="form-text text-muted">
              Paste the _id of the user who owns this listing.
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Item Image</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                />
                Posting…
              </>
            ) : (
              "Post Listing"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddListing;
