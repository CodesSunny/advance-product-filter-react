import React from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  const goToProducts = () => {
    navigate("/search?category=&priceRange=&page=1");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-8">Welcome to the Shop</h1>
      <button
        onClick={goToProducts}
        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg text-xl"
      >
        Go to Products
      </button>
    </div>
  );
};

export default Home;
