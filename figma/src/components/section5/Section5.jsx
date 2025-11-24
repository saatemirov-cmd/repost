import React from 'react'
import './section5.css'
import many from '../../assets/group 60.png'
import kart1 from '../../assets/vector 2.png'
import kart2 from '../../assets/second.png'
import kart3 from '../../assets/fries 1.png'
import kart4 from '../../assets/pizza 1.png'

function Section5() {
  return (
    <div className='section5'>
      <h1 className='htext'>About us</h1>
      <p className='graph'>In just a couple of years, we have opened 6 outlets <br />
       in different cities: Kazan, Chelyabinsk, Ufa, Samara, <br />
       Izhevsk, and in the future we plan to develop the <br />
       network in other major cities of Russia.</p>
       <img className='all-img' src={many} alt="" />
       <p className='graph'>
        The kitchen of each point is at least: 400-500 <br /> sq. m. meters, hundreds of employees, smoothly <br />
         performing work in order to receive / prepare / <br />
         form / deliver customer orders on time.
       </p>
       <div className='dis-flex'>
        <img className='logo1' src={kart1} alt="" />
        <img className='logo2' src={kart2} alt="" />
        <img className='logo3' src={kart3} alt="" />
        <img className='logo4' src={kart4} alt="" />
       </div>
    </div>
  )
}

export default Section5
