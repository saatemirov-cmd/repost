// import React, { useState } from "react";
// import {motion} from "framer-motion"
// import "./home.css";
// import myVideo from "../../assets/Korean Western Restaurant.mp4";
// import chagy from "../../assets/lightning 2.png";
// import foto1 from '../../assets/vector 2.png'
// import foto2 from '../../assets/vector 1.png'
// import foto3 from '../../assets/pizza 1.png'
// import foto4 from '../../assets/pizza.png'
// import foto5 from '../../assets/fries 1.png'
// import Section5 from "../section5/Section5";
// import Section2 from "../section2/Section2";
// import Section3 from "../section3/Section3";
// import Footer from "../footer/Footer";


// function Home() {
//   const [active, setActive] = useState("first");

//   const [selectedCategory, setSelectedCategory] = useState("Show All");
//   const downloadVideo = () => {
//     const a = document.createElement("a");
//     a.href = myVideo;
//     a.download = "Korean Western Restaurant.mp4";
//     a.click();
//   };

//   return (
//     <div className="videos">
//       <h1 className="fast fade-in">The Fastet</h1>
//       <div className="felx fade-in">
//         {" "}
//         <h1 className="pizz fade -in">Pizza</h1>
//         <img className="img1 fade-in" src={chagy} alt="" />
//         <h1 className="dely fade -in">Delivery</h1>
//       </div>
//        <p className="par fade-in">
//           We will deliver juicy pizza for your family in 30 <br />
//           minutes, if the courier is late - pizza is free!
//         </p>
//         <p className="cooking fade-in">Coocking proces:</p>
//         <video className="video1 fade-in" src={myVideo} width="250px" controls></video> <br />
//         <button className="pro-btn fade-in" onClick={downloadVideo}>Download</button>
//       <div className="dis">
//         <button onClick={()=>setActive('first')} className={active === 'first' ? 'btnd active fade-in' : 'btnd fade-in' }>Pizza-Menu</button>
//         <button onClick={()=>setActive('second')} className={active === 'second' ? 'btndd active fade-in' : 'btndd fade-in'}>To order</button>
//       </div>
//       <div className="div-block">
//         <img className="position1 fade-in" src={foto1} alt="" />
//         <img className="position2 fade-in" src={foto2} alt="" />
//         <img className="position4 fade-in" src={foto4} alt="" />
//         <img className="position3 fade-in" src={foto3} alt="" />
//         <img className="position5 fade-in" src={foto5} alt="" />
//       </div>
//       <Section2 />
//       <Section3 />
//       <Section5 />
//       <Footer />
//     </div>
//   );
// }

// export default Home;


import React, { useState } from "react";
import {motion} from "framer-motion"
import "./home.css";
import myVideo from "../../assets/Korean Western Restaurant.mp4";
import chagy from "../../assets/lightning 2.png";
import foto1 from '../../assets/vector 2.png'
import foto2 from '../../assets/vector 1.png'
import foto3 from '../../assets/pizza 1.png'
import foto4 from '../../assets/pizza.png'
import foto5 from '../../assets/fries 1.png'
import Section5 from "../section5/Section5";
import Section2 from "../section2/Section2";
import Section3 from "../section3/Section3";
import Footer from "../footer/Footer";
import Section4 from "../section4/Section4";

function Home() {
  const [active, setActive] = useState("first");

  
  const [cartItems, setCartItems] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);


  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    setIsModalOpen(true);
  };

  const downloadVideo = () => {
    const a = document.createElement("a");
    a.href = myVideo;
    a.download = "Korean Western Restaurant.mp4";
    a.click();
  };

    const [selectedCategory, setSelectedCategory] = useState("Show All");


  return (
    <div className="videos">
      <h1 className="fast fade-in">The Fastet</h1>
      <div className="felx fade-in">
        <h1 className="pizz fade -in">Pizza</h1>
        <img className="img1 fade-in" src={chagy} alt="" />
        <h1 className="dely fade -in">Delivery</h1>
      </div>

      <p className="par fade-in">
        We will deliver juicy pizza for your family in 30 <br />
        minutes, if the courier is late - pizza is free!
      </p>

      <p className="cooking fade-in">Coocking proces:</p>

      <video className="video1 fade-in" src={myVideo} width="250px" controls></video> <br />
      <button className="pro-btn fade-in" onClick={downloadVideo}>Download</button>

      <div className="dis">
        <button
          onClick={() => setActive('first')}
          className={active === 'first' ? 'btnd active fade-in' : 'btnd fade-in'}>
          Pizza-Menu
        </button>

        <button
          onClick={() => setActive('second')}
          className={active === 'second' ? 'btndd active fade-in' : 'btndd fade-in'}>
          To order
        </button>
      </div>

      <div className="div-block">
        <img className="position1 fade-in" src={foto2} alt="" />
        <img className="position2 fade-in" src={foto1} alt="" />
        <img className="position4 fade-in" src={foto4} alt="" />
        <img className="position3 fade-in" src={foto3} alt="" />
        <img className="position5 fade-in" src={foto5} alt="" />
      </div>

    
      <Section2 selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory} />
      <Section3  selectedCategory={selectedCategory}/>
      <Section4 addToCart={addToCart} />
      <Section5 />
      <Footer />

    
      {isModalOpen && (
        <div className="modal-bg">
          <div className="modal-window">

            <h2>Your Order</h2>

            {cartItems.map((item, i) => (
              <div key={i} className="modal-item">
                <img src={item.img} alt="" />
                <div>
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p>Qty: {item.qty}</p>
                  <p>Price: {item.price}$</p>
                </div>
              </div>
            ))}

            <button className="close-btn" onClick={() => setIsModalOpen(false)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;
