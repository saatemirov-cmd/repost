import React, { useState } from "react";
import "./section2.css";
import { products } from "./beckend";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Section2({ selectedCategory, setSelectedCategory }) {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState({});
  const [selectedSize, setSelectedSize] = useState({});
  const [prices, setPrices] = useState({});

  const filteredProducts =
    selectedCategory === "Show All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Выбор размера
  const selectSize = (id, size) => {
    const basePrice = products.find((p) => p.id === id).prices[size];

    setSelectedSize((prev) => ({ ...prev, [id]: size }));
    setQuantity((prev) => ({ ...prev, [id]: 1 })); // ставим Qty = 1
    setPrices((prev) => ({ ...prev, [id]: basePrice })); // сразу новая цена
  };

  // Плюс
  const increment = (id) => {
    const size = selectedSize[id];
    if (!size) return;

    const base = products.find((p) => p.id === id).prices[size];
    const newQty = (quantity[id] || 0) + 1;

    setQuantity((prev) => ({ ...prev, [id]: newQty }));
    setPrices((prev) => ({ ...prev, [id]: base * newQty }));
  };

  // Минус
  const decrement = (id) => {
    if (!quantity[id] || quantity[id] === 0) return;

    const size = selectedSize[id];
    const base = products.find((p) => p.id === id).prices[size];
    const newQty = quantity[id] - 1;

    if (newQty <= 0) {
      // Возвращаем в ноль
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
                    {s}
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
  onClick={() =>
    addToCart({
      uid: Date.now(),      // уникальный ID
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
      {/* <img src={menu} className='imgmenu' alt="" />
        <img src={menu} className='imgmenu2' alt="" /> */}
    </div>
  );
}

export default Section2;
