import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import email_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import adrs_icon from '../../assets/adrs-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {



const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };





  return (
    <div className='contact'>
      <div className="contact-col">
        <h3> Send Us A Message <img src={msg_icon} alt=''/></h3>
            <p>
               Feel Free To Reach Out Through Contact Form Or Find Our Contact 
               Information Below. Your Feedback, Questions And Suggestions Are 
               Important To Us As We Strive To Provide Exceptional service To Our 
               University Community.
            </p>
              <ul>
                <li><img src={email_icon} alt=''/>areebairamiftekharahmad@gmail.com</li>
                <li><img src={phone_icon} alt=''/>8625866230</li>
                <li><img src={adrs_icon} alt=''/>Malegaon</li>
              </ul>
      </div>
      <div className="contact-col">
      <form onSubmit={onSubmit }>
        <label>Your Name</label>
        <input type='text' name='name' placeholder='Enter Your Name' required/>
        <label>Phone Number</label>
         <input type="tel" name='phone' placeholder='Enter Your Mobile Number' required/>
         <label>Write Your Message Here</label>
          <textarea name='message'  rows="6" placeholder='Enter Your Message'required></textarea>
          <button type='Submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt=''/></button>
      </form>
      <span>{result}</span>
      </div>
      </div>
      )
}

export default Contact