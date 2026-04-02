import { useParams } from "react-router-dom";
import { useState } from "react";
import providers from "../data/providersData";
import foodItems from "../data/foodData";

function ProviderDetails({ cart, setCart }) {
  const [addedItems, setAddedItems] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("");

  const { id } = useParams();

  const provider = providers.find((item) => item.id == id);
  const menu = foodItems.filter((item) => item.providerId == id);

  function addToCart(item) {
    setCart([...cart, item]);
    setAddedItems([...addedItems, item.id]);
  }

  function handleSubscribe() {
    if (!selectedPlan) {
      alert("Please select a plan");
      return;
    }

    const subscription = {
      id: Date.now(),
      type: "subscription",
      providerName: provider.name,
      plan: selectedPlan,
      price:
        selectedPlan === "Daily"
          ? provider.price
          : selectedPlan === "Weekly"
          ? provider.price * 7
          : provider.price * 30,
    };

    setCart([...cart, subscription]);
    alert("Subscription added to cart!");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{provider.name}</h1>

      <img src={provider.image} style={{ width: "300px" }} />

      <p>{provider.cuisine}</p>
      <p>Rating: {provider.rating}</p>
      <p>₹{provider.price}</p>

      {/* 🔽 SUBSCRIPTION SECTION */}
      <h2>Subscription Plans</h2>

      <div style={styles.subscription}>
        <select onChange={(e) => setSelectedPlan(e.target.value)}>
          <option value="">Select Plan</option>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </select>

        <button onClick={handleSubscribe}>Subscribe</button>
      </div>

      <h2>Menu</h2>

      {menu.map((item) => (
        <div key={item.id} style={styles.menuItem}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>{item.type}</p>

          <button onClick={() => addToCart(item)}>
            {addedItems.includes(item.id) ? "Added" : "Add to Cart"}
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  menuItem: {
    border: "1px solid #ddd",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
  },
  subscription: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
};

export default ProviderDetails;