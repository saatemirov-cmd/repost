import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./cartmodal.css";

function CartModal() {
  const { cart, isOpen, closeCart } = useContext(CcartContext);

  if (!isOpen) return null;

  return (
    <div className="cart-bg">
      <div className="cart-window">

        <button className="close" onClick={closeCart}>×</button>
        <h2>Your Order</h2>

        {cart.length === 0 && <p className="empty">Cart is empty</p>}

        {cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.img} alt="" />
            <div>
              <h3>{item.name}</h3>
              <p>Size: {item.size}</p>
              <p>Qty: {item.qty}</p>
            </div>
            <h4>${item.price}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartModal;