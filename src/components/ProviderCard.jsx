import { Link } from "react-router-dom";

function ProviderCard({ provider }) {
  return (
    <Link to={`/provider/${provider.id}`} style={{ textDecoration: "none", color: "black" }}>
  <div style={styles.card}>
    <img src={provider.image} style={styles.image} />

    <h3 style={{ margin: "10px" }}>{provider.name}</h3>
    <p>{provider.cuisine}</p>
    <p>⭐ {provider.rating}</p>
    <p>{provider.price}</p>
  </div>
  </Link>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    width: "250px",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
};

export default ProviderCard;