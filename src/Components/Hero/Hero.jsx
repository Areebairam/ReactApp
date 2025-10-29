import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/arrow.jpg'

const Hero = () => {
  return (
    <div className='hero container'>
     <div className='hero-text'>
      <h1>We Ensure Better Education For A Better World</h1>
      <p>Our Cutting-edge Curriculum Is Designed to Empower Students With The Knowledge
        ,Skills And Experience Needed To Excel In The Dynamic Field Of Education.
      </p>
      <button className='btn'>EXPLORE MORE<img src= {dark_arrow} alt=''/></button>
     </div>
    </div>
  )
}

export default Hero