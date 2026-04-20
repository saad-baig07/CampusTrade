import { Link } from "react-router-dom"

function ProductCard({ product }){
    return (
        <div className="card">
            <img src={product.imageName} alt="" className="card-img-top" style={{ height: '150px', objectFit: 'cover' }} />
            <div className="card-body">
                <h4 className="card-title">{product.itemName}</h4>
                <p className="card-text">{product.description?.substring(0, 100) || 'No description'}...</p>
                <p className="card-text"><strong>₹{product.price}</strong> &nbsp; <span className="badge bg-secondary">{product.condition}</span></p>
                <Link to={`/products/${product._id}`} className="btn btn-sm btn-primary">Details</Link>
            </div>
        </div>
    )
}

export default ProductCard