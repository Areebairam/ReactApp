import React from 'react'
import './Programs.css'
import program_1 from '../../assets/program_1.jpg'
import program_2 from '../../assets/program_2.jpg'
import program_3 from '../../assets/program_3.jpg'
import Gprogram_icon_1 from '../../assets/Gprogram-icon-1.png'
import Mprogram_icon_2 from  '../../assets/Mprogram-icon-2.png'
import Pprogram_icon_3 from  '../../assets/Pprogram-icon-3.png'




const Programs = () => {
  return (
    <div className='programs' >
     <div className="program">
        <img src={program_1} alt=''/>
       <div className="caption">
        <img src={Gprogram_icon_1} alt=''/>
        <p>Graduation Degree</p>
       </div>
    </div>

    <div className="program">
        <img src={program_2} alt=''/>
       <div className="caption">
        <img src={Mprogram_icon_2} alt=''/>
        <p>Master Degree</p>
       </div>
    </div>

    <div className="program">
        <img src={program_3} alt=''/>
        <div className="caption">
        <img src={Pprogram_icon_3} alt=''/>
        <p>Post Graduation Degree</p>
       </div>
    </div>

    </div>
  )
}

export default Programs