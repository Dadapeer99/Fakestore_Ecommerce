import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);

        const uniqueCategories = [
          "All",
          ...new Set(data.map((item) => item.category)),
        ];

        setCategories(uniqueCategories);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleCategory = (category) => {
    if (category === "All") {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(
      (product) => product.category === category
    );

    setFilteredProducts(filtered);
  };

  return (
    <div className="container">
      <h1>Fake Store E-Commerce</h1>

      <div className="categories">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              alt={product.title}
            />

            <h3>{product.title}</h3>

            <p className="price">
              ${product.price}
            </p>

            <p className="category">
              {product.category}
            </p>

            <button>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;