import React, { useState,useEffect } from "react";

function Fetch() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);
  return (
    <>
      <h2>Product Feed</h2>
      {products.map((product) => (
        <div  key={product.id}
          style={{
            border: "1px solid",
            margin: "10px",
            padding: "10px",
            borderRadius: "5px",
          }}>
          <h3>{product.title}</h3>
          <p>
            <strong>Brand:</strong> {product.brand}
           
          </p>
            <p>
            <strong>sku:</strong> {product.sku}
          </p>
            <p>
            <strong>weight:</strong> {product.weight}
          </p>
          {/* <h4>Dimension</h4>
          {product.dimensions.map((dimension,index)=>(
            <div key={index}
              style={{
                border: "1px dashed gray",
                margin: "5px",
                padding: "5px",
              }} >
                    <p>width: {dimension.width}</p>
            </div>
          ))} */}
          <p>
            <strong>Price:</strong> ${product.price}
          </p>
          <p>
            <strong>Rating:</strong> {product.rating}
          </p>
          <p>
            <strong>warrantyInformation:</strong> {product.warrantyInformation}
          </p>
          <p>
            <strong>shippingInformation:</strong> {product.shippingInformation}
          </p>
           <p>
            <strong>availabilityStatus:</strong> {product.availabilityStatus}
          </p>
            <p>
            <strong>returnPolicy:</strong> {product.returnPolicy}
          </p>
          
            <p>
            <strong>minimumOrderQuantity:</strong> {product.minimumOrderQuantity}
          </p>
          
          
          
          <p>{product.description}</p>
           <img
            src={product.thumbnail}
            alt={product.title}
            style={{ width: "100px", marginTop: "10px" }}
          />
           <h4>Reviews:</h4>
          {product.reviews.map((review, index) => (
            <div
              key={index}
              style={{
                border: "1px dashed gray",
                margin: "5px",
                padding: "5px",
              }}
            >
              <p>Reviewer: {review.reviewerName}</p>
              <p>Email: {review.reviewerEmail}</p>
              <p>Rating: {review.rating}</p>
              <p>Comment: {review.comment}</p>
              <p>Date: {new Date(review.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

export default Fetch;
