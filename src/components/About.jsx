import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.avif';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';









function About()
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









  <section class="about-section">
    <div class="container">

      
      <h2 class="about-title">About Us</h2>
      <p class="about-subtitle">
        We craft more than coffee — we create moments that warm your heart and lift your spirits.
      </p>

      
      <div class="about-grid">

        <div class="about-item">
          <span class="about-icon">☕</span>
          <h4>Our Beans</h4>
          <p>Premium, ethically sourced coffee beans for the perfect cup every time.</p>
        </div>

        <div class="about-item">
          <span class="about-icon">🧑‍🍳</span>
          <h4>Expert Brewing</h4>
          <p>Skilled baristas craft each cup with care, precision, and passion.</p>
        </div>

        <div class="about-item">
          <span class="about-icon">🪑</span>
          <h4>Ambience</h4>
          <p>A calm, elegant space designed for conversations, work, or relaxation.</p>
        </div>

        <div class="about-item">
          <span class="about-icon">⭐</span>
          <h4>Quality Promise</h4>
          <p>Consistency in taste and freshness in every cup — always.</p>
        </div>

      </div>

    </div>
  </section>
























<div class="container-fluid bg-light py-5">
  <div class="container text-center">

    <h2 class="fw-bold">
      ☕ Special Combo Offer
    </h2>

    <h4 class="text-muted">
      Flat 20% OFF on Cold Brew & Lattes — limited time.
    </h4>

    <Link to ="/Offer" className="btn btn-warning">
      Grab Now
    </Link>


</div>
</div>


      <div className="card mb-3 shadow-sm">
    <div className="card-body text-center">
      <h5 className="card-title">☕ Espresso Boost Offer</h5>
      <p className="card-text text-muted">
        Buy 1 Get 1 Free on Espresso
      </p>
      <a href="#" className="btn btn-warning w-50">
        View Offer
      </a>
    </div>
  </div>

  
  <div className="card mb-3 shadow-sm">
    <div className="card-body text-center">
      <h5 className="card-title">🧊 Cold Brew Special</h5>
      <p className="card-text text-muted">
        Flat 20% OFF on Cold Brew Coffee
      </p>
      <a href="#" className="btn btn-warning w-50">
        View Offer
      </a>
    </div>
  </div>

  
  <div className="card mb-3 shadow-sm">
    <div className="card-body text-center">
      <h5 className="card-title">🥛 Latte Love Offer</h5>
      <p className="card-text text-muted">
        Get ₹50 OFF on Classic Latte
      </p>
      <a href="#" className="btn btn-warning w-50">
        View Offer
      </a>
    </div>
  </div>

  
  <div className="card mb-3 shadow-sm">
    <div className="card-body text-center">
      <h5 className="card-title">🍫 Mocha Treat Offer</h5>
      <p className="card-text text-muted">
        Buy 2 Get 1 Free on Mocha
      </p>
      <a href="#" className="btn btn-warning w-50">
        View Offer
      </a>
    </div>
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

export default About;









    



        

    









    


     





    

    
   
