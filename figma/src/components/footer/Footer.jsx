import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";
import inst from '../../assets/insta.png'
import twit from '../../assets/twit.png'
import face from '../../assets/face.png'

function Footer() {
  return (
    <div className="ground">
      <div className="position">
        <h1 className="hello">pizzashop</h1>
        <ul className="ulka">
          <li><Link  className="last" to="/">Home</Link></li>
          <li>
            <Link to="about">About us</Link>
          </li>
          <li>
            <Link to="event">Events</Link>
          </li>
          <li>
            <Link to="menu">Menu</Link>
          </li>
        </ul>
        <ul className="ulka2">
          <li><Link  className="last" to="event">Events</Link></li>
          <li><Link to="cofee">3 pizza 1 free cofee</Link></li>
          <li><Link to="price">2 pizza for 1 prise</Link></li>
          <li><Link to="tour">kitchen tour</Link></li>
        </ul>
        <ul className="ulka3">
          <li><Link to="menu">Menu</Link></li>
          <li>Show all</li>
          <li>Seaproducts</li>
          <li>Vegan </li>
          <li>Meat</li>
        </ul>
        <ul className="ulka4">
          <li><Link className="last"  to="about">About us</Link></li>
          <li><Link to="hist">Our history</Link></li>
          <li><Link to="we">Why we?</Link></li>
        </ul>
        <div className="footer">
          <a href="https://www.instagram.com/dodopizza/?hl=en">
            <img src={inst} alt="" />
          </a>
          <a href="https://x.com/dodopizzang/status/1376247146056400898">
            <img src={twit} alt="" />
          </a>
          <a href="https://www.facebook.com/dodopizzakg/">
            <img src={face} alt="" />
          </a>
        </div>
      </div>
      <p>Bishkek</p>
      <a className="pizz66" href="https://wa.me/996708546403"><h1 className="hov1">+996 708 546 403 Shaatemiorv Alihan</h1></a>
      <a className="pizz66" href="https://wa.me/996708546403"><h1 className="hov1">+996 225 325 666 Sheraliev Bayans</h1></a>
    </div>
  );
}

export default Footer;
