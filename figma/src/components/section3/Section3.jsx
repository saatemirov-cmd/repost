import React, { useState } from "react";
import piz from "../../assets/menu.png";
import "./section3.css";
import { products3 } from "./becken2";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Section3({ selectedCategory }) {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState({});
  const [selectedSize, setSelectedSize] = useState({});
  const [prices, setPrices] = useState({});

  // Выбор размера
  const chooseSize = (id, size) => {
    const base = products3.find((p) => p.id === id).prices[size];
    setSelectedSize((prev) => ({ ...prev, [id]: size }));
    setQuantity((prev) => ({ ...prev, [id]: 1 }));
    setPrices((prev) => ({ ...prev, [id]: base }));
  };

  // + qty
  const plus = (id) => {
    const size = selectedSize[id];
    if (!size) return;
    const base = products3.find((p) => p.id === id).prices[size];
    const newQty = (quantity[id] || 0) + 1;
    setQuantity((prev) => ({ ...prev, [id]: newQty }));
    setPrices((prev) => ({ ...prev, [id]: base * newQty }));
  };

  // – qty
  const minus = (id) => {
    if (!quantity[id] || quantity[id] === 0) return;
    const size = selectedSize[id];
    const base = products3.find((p) => p.id === id).prices[size];
    const newQty = quantity[id] - 1;
    if (newQty <= 0) {
      setQuantity((prev) => ({ ...prev, [id]: 0 }));
      setPrices((prev) => ({ ...prev, [id]: 0 }));
      return;
    }
    setQuantity((prev) => ({ ...prev, [id]: newQty }));
    setPrices((prev) => ({ ...prev, [id]: base * newQty }));
  };

  // Добавить в корзину

  return (
    <div className="s31">
      {/* Шапка с картинкой */}
      <div className="s3-header">
        <img src={piz} className="piz" alt="" />
        <h1>MOST POPULAR PIZZA</h1>
      </div>

      {/* Карточки */}
      <div className="s3-cards">
        {products3
          .filter((p) =>
            selectedCategory === "Show All"
              ? true
              : p.category === selectedCategory
          )
          .map((product) => {
            const size = selectedSize[product.id];
            const qty = quantity[product.id] || 0;
            const price = prices[product.id] || 0;

            return (
              <div key={product.id} className="s3-card">
                <img src={product.img} alt={product.name} className="s3-img" />

                <h1 className="s3-name">{product.name}</h1>
                <p className="s3-recipe">{product.recipe}</p>

                <div className="s3-sizes">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => chooseSize(product.id, s)}
                      className={size === s ? "s3-size active" : "s3-size"}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <button className="s3-ingredients">+ ingredients</button>

                <div className="s3-price-row">
                  <div className="s3-price-left">
                    <h4 className="s3-price">{price.toFixed(2)}</h4>
                    <span className="s3-currency">$</span>
                  </div>

                  <div className="s3-qty">
                    <button
                      onClick={() => minus(product.id)}
                      className="s3-qty-btn"
                    >
                      -
                    </button>
                    <span className="s3-qty-num">{qty}</span>
                    <button
                      onClick={() => plus(product.id)}
                      className="s3-qty-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="order-btn"
                  onClick={() =>
                    addToCart({
                      uid: Date.now(), // уникальный ID
                      id: product.id,
                      name: product.name,
                      img: product.img,
                      size: size,
                      qty: qty,
                      price: price,
                    })
                  }
                >
                  Order Now
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Section3;
