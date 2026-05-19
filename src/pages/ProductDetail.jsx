import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();

 
  const item = location.state;

 
  if (!item) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-xl font-bold">No Product Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-gray-200 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

     
      <div className="w-full h-96 rounded-3xl overflow-hidden shadow mb-8">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-contain"
        />
      </div>

      
      
      <h1 className="text-3xl font-bold mb-2">{item.name}</h1>

      
      <p className="text-lg text-amber-700 font-semibold mb-4">
        ${item.price}
      </p>

      
      <p className="text-gray-600 leading-relaxed">
        This is a delicious {item.name} made with high-quality ingredients.
        Perfect for coffee lovers who enjoy rich flavor and smooth taste.
        You can enjoy it hot or iced depending on your preference.
      </p>

     
      <button
        onClick={() => navigate(-1)}
        className="mt-8 px-5 py-2 bg-black text-white rounded-full"
      >
        ← Back
      </button>
    </div>
  );
}