import React, { useEffect, useState } from "react";

const ProductList = ({ selectedCategories }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = () => {
    if (selectedCategories.includes("All Products")) {
      return products; 
    } else if (selectedCategories.length === 0) {
      return []; 
    } else {
      return products.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }
  };

  const showMessage = selectedCategories.length === 0 || filteredProducts().length === 0;

  if (loading) return <p>Loading products...</p>;

  return (
    <div
      style={{
        flex: 1,
        padding: "20px",
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
      }}
    >
      {showMessage ? (
        <p>Please select a category</p>
      ) : (
        filteredProducts().map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              maxWidth: "200px",
              textAlign: "center",
              height:'350px'
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", height: "150px", objectFit: "contain" }}
            />
            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{product.title}</h3>
            <p>${product.price}</p>
            <p>Rating: {product.rating.rate} ⭐</p>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductList;
