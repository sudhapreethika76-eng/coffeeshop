import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.avif';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import image2 from '../assets/images/pimg1.jpg';
import image3 from '../assets/images/pimg2.jpg';
import image4 from '../assets/images/pimg3.jpg';
import image5 from '../assets/images/pimg4.avif';

import image6 from '../assets/images/mimg1.avif';
import image7 from '../assets/images/mimg2.jpg';
import image8 from '../assets/images/mimg3.avif';
import image9 from '../assets/images/mimg4.jpg';

import image10 from '../assets/images/simg1.avif';
import image11 from '../assets/images/simg2.avif';
import image12 from '../assets/images/simg3.jpg';
import image13 from '../assets/images/simg4.avif';





function Products()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'Chocolate' }}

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




    

  <h4>TOP CATEGORIES</h4>
  <h6> Explore The Recent Most Bought Drinks This Week </h6>


  
<div className="coffee-section">
  <div className="coffee-card">
    <img src={image2} alt="Hot Chocolate"/>
    <span>Cappuccino</span>
  </div>

  <div className="coffee-card">
    <img src={image3} alt="Espresso Coffee"/>
    <span>Hot chocolate</span>
  </div>

  <div className="coffee-card">
    <img src={image4} alt="Mocha Coffee"/>
    <span>Mocha Coffee</span>
  </div>

  <div className="coffee-card">
    <img src={image5} alt="Latte Coffee"/>
    <span>Espresso coffee</span>
  </div>
</div>


    

      
<section className="categories">
  <h4>MILK SHAKES</h4>


  <div className="category-grid">

    <div className="card">
      <img src={image6} className="img-fluid rounded circle" alt="coffee"/>
      
      <p>BISCOFF MILKSHAKES</p>

      <div className="mb-2">
      <span className="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
<h6 className="fw-bold">₹199</h6>
    </div>


    <div className="card">
      <img src={image7} className="img-fluid rounded circle" alt="coffee"/>
      
      <h6>CARAMEL MILKSHAKE</h6>
      
<div class="mb-2">
      <span className="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
       <h6 className="fw-bold">₹239</h6>
    </div>


    <div className="card">
      <img src={image8} className="img-fluid rounded circle" alt="coffee"/>
      
      <h6>CHOCOLATE MILKSHAKE</h6>
      
<div class="mb-2">
    <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
         <h6 class="fw-bold">₹149</h6>
    </div>

    
    <div className="card">
      <img src={image9} className="img-fluid rounded circle" alt="coffee"/>
      
      <h6>OREO MILKSHAKE</h6>
      

      <div class="mb-2">
      <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
     <h6 class="fw-bold">₹139</h6>
    </div>

    </div>
</section>
        
        


        
        


    



    


<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">OUR SPECIAL DESSERT</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image10} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image11} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    <div className="col-6 col-sm-4 col-md-3">
      <img src={image12} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image13} className="img-fluid rounded" alt="Instagram 2"/>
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

export default Products;








    







