import { useState } from "react";
import providersData from "../data/providersData";
import ProviderCard from "../components/ProviderCard";

function Providers() {
  const [filteredProviders, setFilteredProviders] = useState(providersData);

  const [filter, setFilter] = useState({
    cuisine: "",
    price: "",
  });

  const handleFilter = () => {
    let result = providersData;

    if (filter.cuisine) {
      result = result.filter(
        (p) => p.cuisine === filter.cuisine
      );
    }

    if (filter.price) {
      result = result.filter(
        (p) => p.price <= Number(filter.price)
      );
    }

    setFilteredProviders(result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Tiffin Providers</h1>

      {/* 🔽 FILTER SECTION */}
      <div style={styles.filters}>
        <select
          value={filter.cuisine}
          onChange={(e) =>
            setFilter({ ...filter, cuisine: e.target.value })
          }
        >
          <option value="">All Cuisines</option>
          <option value="North Indian">North Indian</option>
          <option value="South Indian">South Indian</option>
          <option value="Veg Meals">Veg Meals</option>
          <option value="Mughlai">Mughlai</option>
          <option value="Healthy">Healthy</option>
        </select>

        <select
          value={filter.price}
          onChange={(e) =>
            setFilter({ ...filter, price: e.target.value })
          }
        >
          <option value="">Any Price</option>
          <option value="100">Under ₹100</option>
          <option value="120">Under ₹120</option>
          <option value="150">Under ₹150</option>
          <option value="200">Under ₹200</option>
        </select>

        <button style={styles.btn} onClick={handleFilter}>
          Apply Filters
        </button>
      </div>

      {/* 🔽 PROVIDERS LIST */}
      <div style={styles.container}>
        {filteredProviders.length > 0 ? (
          filteredProviders.map((item) => (
            <ProviderCard key={item.id} provider={item} />
          ))
        ) : (
          <p>No providers found</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "20px",
  },
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  btn: {
    padding: "8px 15px",
    background: "#FF7A00",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Providers;