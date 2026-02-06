import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.avif';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import image1 from '../assets/images/vimg1.jpg';

import image2 from '../assets/images/cimg1.jpg';
import image3 from '../assets/images/cimg2.avif';




function Offer()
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
                 <Link to="/Offer" className="nav-link text-white d-flex align-items-center">Offer</Link>
               </li>


        <li className="nav-item mx-1">
                         <Link to="/contact" className="nav-link text-white d-flex align-items-center">Contact</Link>
                       </li>

      </ul>
    </div>
  </div>
</nav>


    
 






<section className="mt-4">
  <h4>COMBO OFFERS🔥</h4>

<h5>Perfect coffee & dessert pairings</h5>

  <div className="category-grid">

    <div className="card">
      <img src={image2} className="img-fluid rounded circle" alt="coffee"/>
      
      <h6>Cofeee+cookie</h6>

<h6 class="fw-bold">₹199</h6>
    </div>


    <div className="card">
      <img src={image3} className="img-fluid rounded circle" alt="coffee"/>
      
      <h6>Croissant+Coffee</h6>
      <h6 class="fw-bold">₹159</h6>
    </div>


    
   </div>
</section>
        
        
<h5 className="mt-5">⏰ Happy Hour Deals</h5>

<p>
Special offers available during selected hours every day.
(Timings may vary — visit us to know more.)</p>


 <h4 className="mt-5"> VISIT OUR SHOP</h4>


        <div className="mt-5">
               <img src={image1}
             alt="coffee"
             className="img-fluid rounded mb-4 w-100"/>
 
           <Link to="/Products" className="btn btn-warning px-5">
               Explore 
             </Link>
        </div>
             
        


    



    



    
    
  


          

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

export default Offer;








    


      




   
    
  
      

        

    








    


     

    
   
