import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import axiosClient from "../../apiClient";

function ProductDetails(){
    let { pid } = useParams();
    let [ product, setProduct ] = useState(null);

    async function getProduct(){
        try {
            let res = await axiosClient.get(`/listing/${pid}`)
            let data = res.data
            data.imageName = "http://localhost:5000/uploads/" + data.imageName
            setProduct(data)
        } catch (error) {
            console.log(error);
            setProduct(null);
        }
    }

    useEffect(()=>{
        getProduct()
    }, [])
    
    if(!product) return <p className="text-center mt-4">Loading...</p>;

    return (
        <div className="row g-4">
            <div className="col-md-6">
                <img src={product.imageName} alt="" className="img-fluid rounded" />
            </div>
            <div className="col-md-6">
                <h1>{product.itemName}</h1>
                <p>{product.description}</p>
                <p><strong>Price:</strong> ₹{product.price}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Condition:</strong> {product.condition}</p>
                <p><strong>Status:</strong> {product.status}</p>
                <h5>Owner Details</h5>
                <p><strong>Name:</strong> {product.owner?.name}</p>
                <p><strong>Mobile:</strong> {product.owner?.mobile}</p>
                <p><strong>Email:</strong> {product.owner?.email}</p>
            </div>
        </div>
    )
}

export default ProductDetails