import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* HERO */}
      <div style={styles.hero}>
  <h1>HomeFeast</h1>
  <h3>Fresh homemade meals delivered to your doorstep</h3>
  <Link to="/providers">
  <button style={styles.btn}>Explore Meals</button>
</Link>
</div>

      {/* FEATURE CARDS */}
      <div style={styles.section}>
        <h2>Why Choose Us</h2>

        <div style={styles.cards}>
          <div style={styles.card}>
            <img
              src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
              style={styles.image}
            />
            <h3>Homemade Food</h3>
            <p>Fresh meals cooked by home chefs</p>
          </div>

          <div style={styles.card}>
            <img
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0"
              style={styles.image}
            />
            <h3>Affordable</h3>
            <p>Budget-friendly daily meals</p>
          </div>

          <div style={styles.card}>
            <img
              src="https://images.unsplash.com/photo-1626500155537-93690c24099e"
              style={styles.image}
            />
            <h3>Quality</h3>
            <p>Hygienic and trusted providers</p>
          </div>
        </div>
      </div>

    </div>
  );
}

const styles = {
  hero: {
  width:"100%",
  height: "80vh",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1588644525273-f37b60d78512')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  fontSize: "48px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  textAlign: "center",
},

btn: {
  marginTop: "20px",
  padding: "10px 20px",
  background: "#FF7A00",
  border: "none",
  fontSize: "28px",
  color: "white",
  cursor: "pointer",
},
  section: {
    padding: "50px 20px",
    textAlign: "center",
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
};

export default Home;