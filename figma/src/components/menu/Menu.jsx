import React, { useState, useContext } from "react";
import "./menu.css";
import { products33 } from "./beckend3";
import { CartContext } from "../../context/CartContext";
import Menu2 from "./Menu2";

function Menu({ selectedCategory, setSelectedCategory }) {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState({});
  const [selectedSize, setSelectedSize] = useState({});
  const [prices, setPrices] = useState({});

  const filteredProducts =
    selectedCategory === "Show All"
      ? products33
      : products33.filter((p) => p.category === selectedCategory);

  const selectSize = (id, size) => {
    const basePrice = products33.find((p) => p.id === id).prices[size];
    setSelectedSize((prev) => ({ ...prev, [id]: size }));
    setQuantity((prev) => ({ ...prev, [id]: 1 }));
    setPrices((prev) => ({ ...prev, [id]: basePrice }));
  };

  const increment = (id) => {
    const size = selectedSize[id];
    if (!size) return;
    const base = products33.find((p) => p.id === id).prices[size];
    const newQty = (quantity[id] || 0) + 1;
    setQuantity((prev) => ({ ...prev, [id]: newQty }));
    setPrices((prev) => ({ ...prev, [id]: base * newQty }));
  };

  const decrement = (id) => {
    if (!quantity[id] || quantity[id] === 0) return;
    const size = selectedSize[id];
    const base = products33.find((p) => p.id === id).prices[size];
    const newQty = quantity[id] - 1;

    if (newQty <= 0) {
      setQuantity((prev) => ({ ...prev, [id]: 0 }));
      setPrices((prev) => ({ ...prev, [id]: 0 }));
      return;
    }

    setQuantity((prev) => ({ ...prev, [id]: newQty }));
    setPrices((prev) => ({ ...prev, [id]: base * newQty }));
  };

  const categories = [
    "Show All",
    "Meat",
    "Vegetarian",
    "Sea products",
    "Mushroom",
  ];

  return (
    <div className="s21">
      <div className="s2">
        <h1>Menu</h1>
        <ul>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="s22">
        {filteredProducts.map((product) => {
          const size = selectedSize[product.id];
          const qty = quantity[product.id] || 0;
          const price = prices[product.id] || 0;

          return (
            <div key={product.id} className="card">
              <img src={product.img} alt={product.name} />
              <h1>{product.name}</h1>
              <p>{product.recipe}</p>

              <div className="sizes">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => selectSize(product.id, s)}
                    className={size === s ? "active" : ""}
                  >
                    {s} см
                  </button>
                ))}
              </div>

              <button className="ingredients">+ ingredients</button>

              <div className="price-block">
                <div className="price-info">
                  <h4 className="product-price">{price.toFixed(2)}</h4>
                  <span className="som-symbol">$</span>
                </div>

                <div className="quantity">
                  <button onClick={() => decrement(product.id)}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => increment(product.id)}>+</button>
                </div>
              </div>

              <button
                className="order-btn"
                onClick={() => {
                  if (!size) return alert("Выберите размер!");
                  if (qty <= 0) return alert("Выберите количество!");
                  addToCart({
                    uid: Date.now(), // уникальный ID для разных размеров
                    id: product.id,
                    name: product.name,
                    img: product.img,
                    size: size,
                    qty: qty,
                    price: price,
                  });
                }}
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

export default Menu;
