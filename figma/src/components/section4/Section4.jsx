import React, { useState } from 'react';
import './section4.css';
import f1 from '../../assets/f1.png';
import f2 from '../../assets/f2.png';
import f3 from '../../assets/f3.png';
import f4 from '../../assets/f4.png';
import f5 from '../../assets/f5.png';
import f6 from '../../assets/f6.png';
import f7 from '../../assets/f7.png';

import v1 from '../../assets/v1.mp4'; // HOW WE COOKING
import v3 from '../../assets/v3.mp4'; // KITCHEN TOUR

function Section4() {
  const [showVideo1, setShowVideo1] = useState(false);
  const [showVideo3, setShowVideo3] = useState(false);
  const [showTextF3, setShowTextF3] = useState(false);
  const [showTextF5, setShowTextF5] = useState(false);
  const [showF7Overlay, setShowF7Overlay] = useState(false);
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    alert(`Спасибо за отзыв: ${review}`);
    setReview('');
    setShowF7Overlay(false);
  };

  return (
    <div className="s41">
      <div className="s4">
        {/* ---- HOW WE COOKING ---- */}
        {showVideo1 ? (
          <div className="videoWrap">
            <video className="f1" src={v1} controls autoPlay muted />
            <button className="closeBtn" onClick={() => setShowVideo1(false)}>✕</button>
          </div>
        ) : (
          <img src={f1} className="f1" alt="" />
        )}

        {!showVideo1 && (
          <>
            <h3 className="f1h3">HOW WE <br /> COOKING</h3>
            <button className="f1btn" onClick={() => setShowVideo1(true)}>More</button>
          </>
        )}

        {/* ---- OUR BLOG ---- */}
        <img src={f2} className="f2" alt="" />
        <h3 className="f2h2">OUR BLOG</h3>
        <a href="https://www.youtube.com/@dodopizzakyrgyzstan5664">
          <button className="f2btn">More</button>
        </a>

        <h1 className="s4h1">Events</h1>
        <p className="s4p1">There are regular events in our pizzeria that will</p>
        <p className="s4p2">allow you to eat delicious food for a lower price!</p>
      </div>

      <div className="s42">
        {/* ---- TWO PIZZA FOR 1 PRICE ---- */}
        <div className="f3Wrap">
          <img src={f3} className="f3" alt="" />
          {!showTextF3 && (
            <>
              <h3 className="f3h3">TWO PIZZA <br /> FOR 1 PRICE</h3>
              <button className="f3btn" onClick={() => setShowTextF3(true)}>More</button>
            </>
          )}
          <div className={`f3TextOverlay ${showTextF3 ? 'show' : ''}`}>
            <p>🍕 Italian x2 for 1 price! Perfect for friends & family 🎉 Enjoy fresh, cheesy goodness! 👨‍👩‍👧‍👦</p>
            <button className="closeBtn" onClick={() => setShowTextF3(false)}>✕</button>
          </div>
        </div>

        {/* ---- KITCHEN TOUR ---- */}
        {showVideo3 ? (
          <div className="videoWrap">
            <video className="f4" src={v3} controls autoPlay muted />
            <button className="closeBtn" onClick={() => setShowVideo3(false)}>✕</button>
          </div>
        ) : (
          <img src={f4} className="f4" alt="KITCHEN TOUR" />
        )}

        {!showVideo3 && (
          <>
            <h3 className="f4h4">KITCHEN <br /> TOUR</h3>
            <button className="f4btn" onClick={() => setShowVideo3(true)}>More</button>
          </>
        )}
      </div>

      <div className="s43">
        {/* ---- FREE COFFEE FOR 3 PIZZA ---- */}
        <div className="f5Wrap">
          <img src={f5} className="f5" alt="" />
          {!showTextF5 && (
            <>
              <h3 className="f5h5">FREE COFFEE <br /> FOR 3 PIZZA</h3>
              <button className="f5btn" onClick={() => setShowTextF5(true)}>More</button>
            </>
          )}
          <div className={`f5TextOverlay ${showTextF5 ? 'show' : ''}`}>
            <p>☕ Get a free coffee when you order 3 <br /> pizzas! Perfect for pizza lovers 😋🎉</p>
            <button className="closeBtn" onClick={() => setShowTextF5(false)}>✕</button>
          </div>
        </div>

        <img src={f6} className="f6" alt="" />
        <h3 className="f6h6">OUR <br /> INSTAGRAM</h3>
        <a href="https://www.instagram.com/dodopizzakg/?hl=en">
          <button className="f6btn">More</button>
        </a>

        {/* ---- WHERE ARE YOU CHOOSE US ---- */}
        <div className="f7Wrap">
          <img src={f7} className="f7" alt="" />
          <h3 className="f7h7">WHERE ARE <br /> YOU CHOOSE <br /> US?</h3>
          <button className="f7btn" onClick={() => setShowF7Overlay(true)}>More</button>

          <div className={`f7TextOverlay ${showF7Overlay ? 'show' : ''}`}>
            <h3>Leave your review</h3>
            <input
              type="text"
              placeholder="Your review..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
            <button className="submitBtn" onClick={handleSubmit}>send</button>
            <button className="closeBtn" onClick={() => setShowF7Overlay(false)}>✕</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section4;
