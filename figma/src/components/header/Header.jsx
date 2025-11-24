import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './header.css';
import bask from '../../assets/basket.png';
import { CartContext } from '../../context/CartContext';

function Header() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total } = useContext(CartContext);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openLogin = () => setIsLoginOpen(true);
  const closeLogin = () => setIsLoginOpen(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <div>
      <div className='header'>
        <h1>pizzashop</h1>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="menu">Menu</Link></li>
          <li><Link to="event">Events</Link></li>
          <li><Link to="about">About us</Link></li>
        </ul>
        <div className='imgbtn'>
          <button className='btn' onClick={openLogin}>Log In</button>
          <img
            className='image'
            src={bask}
            alt="cart"
            onClick={openCart}
            style={{ cursor: 'pointer' }}
          />
        </div>
      </div>

      
      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLogin}
          >
            <motion.div
              className="modal-content"
              initial={{ y: "-100vh", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100vh", opacity: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="close-btn1" onClick={closeLogin}>X</button>
              <h2>Войти / Регистрация</h2>
              <form>
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Пароль" required />
                <button className='submit' type="submit">Войти</button>
              </form>
              <p>Нет аккаунта? <button className="register-btn">Зарегистрироваться</button></p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          >
            <motion.div
              className="modal-content"
              initial={{ y: "-100vh", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100vh", opacity: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="close-btn1" onClick={closeCart}>X</button>
              <h2>Ваша корзина</h2>

              {cartItems.length === 0 ? (
                <p>Корзина пуста</p>
              ) : (
                <div>
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <span>{item.name} - ${item.price}</span>
                      <div>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        <button onClick={() => removeFromCart(item.id)}>Удалить</button>
                      </div>
                    </div>
                  ))}
                  <h3>Итого: ${total}</h3>
                  <button onClick={clearCart} style={{ marginTop: '10px' }}>Очистить корзину</button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Header;
