import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Footer from "./Footer.jsx";
import Services from "./Services.jsx";



const App = () => {
  return (
    <>
      <Router>
        <Navbar/>
      
        <Routes>

          <Route path="/home" element={<Home
          />} /> 
             <Route path="/Services" element={<Services/>} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          <Route path="/form" element={<h1>form</h1>} />
        
        
        </Routes>
       <Footer/>
      </Router>
    </>
  );
};

export default App;
