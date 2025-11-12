import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Product from "../components/Product";
import { Header } from "../components/Header2";
function Dashboard() {
  const [products, setproducts] = useState([]);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(
          "https://productinventory-ekl5.onrender.com/product/dash",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        console.log(response.data);

        setproducts(response.data.products); // ✅ store array in state
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div>
      <Header />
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

export default Dashboard;
