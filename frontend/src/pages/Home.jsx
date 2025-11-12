import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import Product from "../components/Product";
import Footer from "../components/Footer";

function Home() {
  const [products, setproducts] = useState([]);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(
          "https://productinventory-ekl5.onrender.com/product"
        );
        setproducts(response.data.products); // ✅ store array in state
        console.log(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts();
  }, []);
  return (
    <div>
      <Navbar />
      <div className="grid grid-cols-4">
        {products.map((p, i) => {
          return (
            <Product
              key={i}
              name={p.name}
              price={p.price}
              description={p.description}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Home;
