import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt='' className='about-img'/>
        <img src={play_icon} alt='' className='play-icon' onClick={()=>{setPlayState(true)}}/>

      </div>
            <div className="about-right">
            <h3>About University</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>A university is a higher education institution that offers a wide range of academic programs,
               awards degrees, and conducts research. They are typically larger than colleges, offering both 
               undergraduate and postgraduate degrees (like bachelor's, master's, and doctoral), and often 
               include professional schools for fields like law, medicine, and engineering. Universities are 
               complex communities of teachers and scholars, often featuring large campuses with housing, libraries, 
               and various research facilities. </p>
               <p>While the terms are sometimes used interchangeably, particularly in the United States, 
                there are key distinctions: 
                Scope of study: Universities generally offer a broader range of subjects and degrees, 
                including advanced master's and Ph.D. programs. Colleges, in contrast, often focus on 
                undergraduate programs and may specialize in certain areas.
                Emphasis on research: Universities, particularly large public or research-oriented ones,
                place a strong emphasis on conducting research and advancing new knowledge. This focus 
                often results in graduate and doctoral programs.
                Size: Universities tend to be larger, with higher enrollment numbers and a greater number 
                of academic departments and schools. 
                Teaching and learning: As centers of higher education, universities offer undergraduate, 
                postgraduate, and doctoral degree programs across a wide range of disciplines, from the 
                arts and humanities to sciences and engineering.
                Research: Universities are crucial for the creation of new knowledge and technologies 
                through academic research. Faculty and graduate students often engage in innovative, 
                interdisciplinary studies that address complex global challenges.
                Community engagement: Universities extend their resources beyond the campus to serve 
                the wider community. This can include offering continuing education programs, participating 
                in local development projects, and addressing social issues.
             </p>
    </div>
    </div>
  )
}

export default About