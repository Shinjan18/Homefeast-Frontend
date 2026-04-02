import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>HomeFeast</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/providers">Providers</Link>
        <Link style={styles.link} to="/cart">Cart</Link>
        <Link style={styles.loginBtn} to="/login">Login</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#FF7A00",
  },
  logo: {
    color: "white",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
  loginBtn: {
    background: "white",
    color: "#FF7A00",
    padding: "6px 12px",
    borderRadius: "5px",
    textDecoration: "none",
  },
};

export default Navbar;