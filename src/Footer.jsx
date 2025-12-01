import "./Footer.css";
const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">

          <div className="footer-section">
            <h3>MyWebsite</h3>
            <p>Building clean and modern web experiences.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>Home</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@example.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2025 MyWebsite | All rights reserved</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
