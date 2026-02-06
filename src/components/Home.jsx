import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.avif';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/caimg3.avif';





function Home()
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


<h4 className="mt-4">Brewed to Perfection</h4>


    <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            
            
            <div className="col-md-6 text-md-start text-center">
              <h4 className="hero-title">Moments Begin With COFFEE</h4>
              
                <h5 className="hero-head">From bold espressos to smooth lattes, enjoy coffee made with care.</h5>

      <br></br>
             
              
      </div>

            
        

     <div className="col-md-6 text-center">
              <img
            src={image1}
            alt="coffee"
            className="img-fluid rounded mb-4 w-100"/>

        <Link to="/Products" className="btn btn-light px-5">
              Explore Menu
            </Link>
            </div>

          </div>
        </div>
      </section>



    
      
     

    
<section class="home-features">
  <div class="container text-center">

    <h2 class="section-title">Crafted Coffee. Calm Moments.</h2>
    <p class="section-subtitle">
      From freshly roasted beans to perfectly brewed cups, we create coffee
      experiences that slow you down and lift you up.
    </p>

    <div class="features-grid">
      <div class="feature-item">
        <span class="feature-icon">☕</span>
        <h4>Hot Brews</h4>
        <p>Rich, bold & comforting</p>
      </div>

      <div class="feature-item">
        <span class="feature-icon">🧊</span>
        <h4>Cold Coffee</h4>
        <p>Smooth & refreshing</p>
      </div>

      <div class="feature-item">
        <span class="feature-icon">🍰</span>
        <h4>Desserts</h4>
        <p>Perfect coffee partners</p>
      </div>

      <div class="feature-item">
        <span class="feature-icon">🌱</span>
        <h4>Fresh Beans</h4>
        <p>Ethically sourced</p>
      </div>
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

export default Home;








    


     