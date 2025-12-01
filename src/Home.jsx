import HomeCom from "./HomeCom"
import "./Home.css";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container text-center text-light">
          <h1 className="hero-title">Welcome to MyWebsite</h1>
          <p className="hero-subtitle">
            A modern React website built with a beautiful Olive-Green theme.
          </p>
          
        </div>
      </section>

      {/*  */}

 <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel">

      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
      </div>

      {/* Images */}
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img src="https://images.pexels.com/photos/919734/pexels-photo-919734.jpeg" className="d-block w-100 car-img" alt="Slide 1" />
          <div className="carousel-caption">
            <h3>Modern & Responsive</h3>
            <p>Clean UI design that adapts beautifully.</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg" className="d-block w-100 car-img" alt="Slide 2" />
          <div className="carousel-caption">
            <h3>Creative Layouts</h3>
            <p>Perfect for business and portfolios.</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg" className="d-block w-100 car-img" alt="Slide 3" />
          <div className="carousel-caption">
            <h3>Pixel Perfect</h3>
            <p>Every section designed with precision.</p>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>


      {/*  */}

      {/* Features Section */}
      <section className="features-section container">
        <h2 className="text-center section-title">Features</h2>

        <div className="row mt-4">


      <HomeCom
       name="Scroll Animations (Modern Trend)"
       img="./assests/ani.jpg"/>
       <HomeCom
       name="RESPONSIVE WEBSITE"
       img="./assests/website.jpg"/>
       <HomeCom
       name="Call-To-Action Banner"
       img="./assests/banner.jpg"/>

     <HomeCom
       name="Call-To-Action Banner"
       img="./assests/banner.jpg"/>
   
       
      
        </div>
      </section>
    </>
  );
};

export default Home;
