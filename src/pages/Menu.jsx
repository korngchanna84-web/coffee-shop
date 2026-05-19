import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MenuSection = ({ title, bannerImg, items, addToCart, navigate }) => (
  <section className="max-w-6xl mx-auto px-6 mb-20">
    <h2 className="text-center text-xl font-serif mb-6 uppercase tracking-widest">
      {title}
    </h2>

    <div className="w-full h-64 rounded-3xl overflow-hidden mb-10 shadow">
      <img src={bannerImg} className="w-full h-full object-cover" />
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col items-center">

          <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden mb-4 shadow">
            <img src={item.img} className="w-full h-full object-cover" />
          </div>

          <h4 className="text-xs font-bold text-center mb-2">
            {item.name} — <span className="text-amber-800">${item.price}</span>
          </h4>

          <div className="flex gap-2">
            <button
              onClick={() => addToCart(item)}
              className="mt-3 text-xs px-4 py-3 bg-amber-700 text-white rounded-full hover:bg-orange-400"
            >
              Add to Cart
            </button>

            <button
              onClick={() => navigate("/productdetail", { state: item })}
              className="text-xs px-4 py-2 bg-gray-300 rounded-full hover:bg-gray-400"
            >
              Detail
            </button>
          </div>

        </div>
      ))}
    </div>
  </section>
);

export default function Menu() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

 
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart"));
    if (saved) setCart(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  
  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.name === item.name);

      if (exist) {
        return prev.map((i) =>
          i.name === item.name
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });

    setMessage(`${item.name} added 🛒`);
    setTimeout(() => setMessage(""), 2000);
  };

  const increaseQty = (name) => {
    setCart((prev) =>
      prev.map((item) =>
        item.name === name
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };


  const decreaseQty = (name) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.name === name
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

 
  const coffeeItems = [
    { name: "Americano", price: 2.5, img: "https://i.pinimg.com/1200x/d6/f2/e9/d6f2e9113aa8f9aef8b59a8e28bd7255.jpg" },
    { name: "Cappuccino", price: 3.5, img: "https://i.pinimg.com/736x/f6/4f/aa/f64faab0d1a53ac8fb05cb26761a714a.jpg" },
    { name: "Caramel Latte", price: 4.2, img: "https://i.pinimg.com/1200x/35/8e/b8/358eb8d2ddd87e3d1721c0ab8a30ab65.jpg" },
    { name: "Ice Latte", price: 3.2, img: "https://i.pinimg.com/736x/8f/b1/d5/8fb1d5410a11056dad5b9e39631bc8f7.jpg" },
  ];

  const matchaItems = [
    { name: "Iced Matcha Latte", price: 4.5, img: "https://i.pinimg.com/1200x/0b/1e/33/0b1e33aacaeda61bcff8918b9d7a56cb.jpg" },
    { name: "Brown Sugar Matcha", price: 5.0, img: "https://i.pinimg.com/736x/e8/df/ba/e8dfbae353c509ebf16d509b1fe51a67.jpg" },
    { name: "Vanilla Matcha", price: 4.75, img: "https://i.pinimg.com/736x/e5/ba/08/e5ba08b87f26f7f19d970a6efe932c57.jpg" },
    { name: "Matcha Strawberry", price: 4.75, img: "https://i.pinimg.com/1200x/37/2f/d0/372fd0a42ef60809bfce82506105f053.jpg" },
  ];

  const bakeryItems = [
    { name: "Mochi Matcha", price: 4.5, img: "https://i.pinimg.com/736x/62/67/af/6267af5841f2dbfe0692284bece1de05.jpg" },
    { name: "Cheesecake", price: 5.2, img: "https://i.pinimg.com/1200x/5c/80/5d/5c805d0fff1be421ffe250cef7f3d6bb.jpg" },
    { name: "Matcha Cake", price: 3.5, img: "https://i.pinimg.com/1200x/a9/9e/fe/a99efed69749e2ca303cef09821a456c.jpg" },
    { name: "Croissant", price: 3.2, img: "https://i.pinimg.com/1200x/87/fe/c7/87fec7c1596fd24a26fdaf1ac9ee53b0.jpg" },
  ];

  return (
    <div className="bg-white min-h-screen pt-10 pb-20">

      {/* TOAST */}
      {message && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
          {message}
        </div>
      )}

      
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <h2 className="font-bold">🛒 Cart: {cart.length} items</h2>
        <p className="text-sm text-gray-600">
          Total: ${total.toFixed(2)}
        </p>

        <div className="mt-4 space-y-2">
          {cart.length === 0 ? (
            <p className="text-gray-400">Cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center border p-2 rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">
                    ${item.price} × {item.qty}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item.name)}
                    className="px-2 bg-gray-200 rounded"
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() => increaseQty(item.name)}
                    className="px-2 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      
      <MenuSection
        title="Coffee Menu"
        bannerImg="https://i.pinimg.com/1200x/44/8b/47/448b475edb6f66896e84fdcea1280b4f.jpg"
        items={coffeeItems}
        addToCart={addToCart}
        navigate={navigate}
      />

      <MenuSection
        title="Matcha Menu"
        bannerImg="https://i.pinimg.com/1200x/9c/b9/ad/9cb9ad71d479d71a0e45d266d38b987e.jpg"
        items={matchaItems}
        addToCart={addToCart}
        navigate={navigate}
      />

      <MenuSection
        title="Dessert Menu"
        bannerImg="https://i.pinimg.com/1200x/c6/0a/d6/c60ad60cd50bc7fe83011e727ab032ac.jpg"
        items={bakeryItems}
        addToCart={addToCart}
        navigate={navigate}
      />
    </div>
  );
}