import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.avif';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/fimg1.avif';
import image2 from '../assets/images/fimg2.avif';





export function Contact()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'chocolate'}}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
      BREW CAFE
    </Link>

  

  

    <button
      className="navbar-toggler bg-white mx-1"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-1">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-1">
          <Link to="/products" className="nav-link text-white d-flex align-items-center">Menu</Link>
        </li>
        
       <li className="nav-item mx-1">
                 <Link to="/about" className="nav-link text-white d-flex align-items-center">About us</Link>
               </li>

               <li className="nav-item mx-1">
                                <Link to="/offer" className="nav-link text-white d-flex align-items-center">Offer</Link>
                              </li>

        <li className="nav-item mx-1">
                         <Link to="/contact" className="nav-link text-white d-flex align-items-center">Contact</Link>
                       </li>

      </ul>
    </div>
  </div>
</nav>


    





<div className="container py-5">

  
  <div className="text-center mb-5">
    <h2 className="fw-semibold">Connect with Us</h2>
    <p className="text-muted">
      We’d love to hear from you. Reach out anytime.
    </p>
  </div>

  <div className="row g-4">

    
    <div className="col-md-5">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="mb-3">Get in Touch</h5>

          <p>📍 Address<br></br>
            Coffee Street, City Center</p>

          <p>📞 Phone<br></br>
            +91 98765 43210</p>

          <p>✉ Email<br></br>
            coffeecafe@gmail.com</p>

          <p>⏰ Open Hours<br></br>
            Mon – Sun : 9 AM – 10 PM</p>
        </div>
      </div>
    </div>


    <div className="col-md-7">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Let's Brew</h5>

          <form>
            <div className="mb-3">
              <input type="text" class="form-control" placeholder="Your Name"/>
            </div>

            <div className="mb-3">
              <input type="email" class="form-control" placeholder="Your Email"/>
            </div>

            <div className="mb-3">
              <input type="text" class="form-control" placeholder="Subject"/>
            </div>

            <div className="mb-3">
              <textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
            </div>

            <button type="submit" className="btn btn-warning w-50">
              Brew ur Message
            </button>
          </form>

        </div>
      </div>
    </div>

  </div>

</div>



            
        

<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">Tap To Follow</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image1} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image2} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    

  </div>
  </section>







           <footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Fresh coffee, cozy vibes. ☕
 
            </p>
        </div>

        <div className="footer-col">
            <h4>Our Menu</h4>
            <ul>
                <li><a href="#">Hot coffee</a></li>
                <li><a href="#">Desserts</a></li>
                <li><a href="#">Milkshakes</a></li>
                <li><a href="#">cold coffee</a></li>
                
              </ul>
                </div>


                <div className="footer-col">
            <h4>Working hours</h4>
            <ul>
                <li><a href="#">Monday to Friday</a></li>
                <li><a href="#"> 10:00AM-8.00PM</a></li>
        
                
            </ul>
                </div>


 


<div className="footer-col">
            <h4>Follow us</h4>
            
           <p>ⓕ ⓘ ⓦ ⓧ</p>
            
        </div>


    </div>
</footer> 
              
    
  </>
    );
}
export default Contact;

