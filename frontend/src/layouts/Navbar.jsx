import { Link, useNavigate } from "react-router-dom";
import { useRef } from "react";

function Navbar() {
  const navigate = useNavigate();
  const searchKeyRef = useRef(null);

  function handleSearch(e) {
    e.preventDefault();
    const searchKey = searchKeyRef.current.value.trim();
    if (searchKey) {
      navigate(`/products/search/${encodeURIComponent(searchKey)}`);
      searchKeyRef.current.value = "";
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎓 CampusTrade
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-listing">
                
              </Link>
            </li>
          </ul>

          <form className="d-flex" role="search" onSubmit={handleSearch}>
            <input
              ref={searchKeyRef}
              className="form-control me-2"
              type="search"
              placeholder="Search items..."
              aria-label="Search"
            />
            <button className="btn btn-outline-light" type="submit">
              🔍
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
