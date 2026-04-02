import { Link } from "react-router-dom";

function Footer() {
  return (
    <div style={styles.footer}>
      <div style={styles.top}>
        
        <div>
          <h2>HomeFeast</h2>
          <p>Enjoy fresh homemade meals delivered to your home.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link style={styles.link} to="/about">About</Link>
          <Link style={styles.link} to="/blog">Blog</Link>
          <Link style={styles.link} to="/privacy">Privacy Policy</Link>
        </div>

        <div>
          <h3>Support</h3>
          <Link style={styles.link} to="/contact">Contact</Link>
          <Link style={styles.link} to="/feedback">Feedback</Link>
        </div>

        <div>
          <h3>Connect</h3>
          <p>info@homefeast.com</p>
          <p>+91 9999999999</p>
        </div>

      </div>

      <div style={styles.bottom}>
        © 2026 HomeFeast | All rights reserved
      </div>
    </div>
  );
}

const styles = {
  footer: {
    marginTop: "50px",
    background: "#f3f3f3",
  },
  top: {
    display: "flex",
    justifyContent: "space-around",
    padding: "30px",
    flexWrap: "wrap",
  },
  bottom: {
    textAlign: "center",
    padding: "10px",
    borderTop: "1px solid #ccc",
  },
  link: {
    display: "block",
    color: "black",
    margin: "5px 0",
    textDecoration: "none",
    cursor: "pointer",
  },
};

export default Footer;