function Cart({ cart, setCart, orders, setOrders }) {
  function removeItem(index) {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  }

  function handleCheckout() {
    setOrders([...orders, ...cart]);
    setCart([]);
    alert("Order placed successfully!");
  }

  // calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Cart</h1>

      {cart.length === 0 ? (
        <p style={styles.empty}>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={styles.card}>
              <div>
                {/* 🔽 Handle both types */}
                {item.type === "subscription" ? (
                  <>
                    <h3 style={styles.name}>{item.providerName}</h3>
                    <p style={styles.plan}>{item.plan} Plan</p>
                  </>
                ) : (
                  <h3 style={styles.name}>{item.name}</h3>
                )}

                <p style={styles.price}>₹{item.price}</p>
              </div>

              <button
                style={styles.removeBtn}
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Section */}
          <div style={styles.totalBox}>
            <h2>Total: ₹{total}</h2>
            <button style={styles.checkoutBtn} onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "600px",
    margin: "auto",
  },
  heading: {
    marginBottom: "20px",
  },
  empty: {
    textAlign: "center",
    color: "gray",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
  },
  name: {
    margin: 0,
  },
  plan: {
    margin: "5px 0",
    color: "#FF7A00",
    fontWeight: "bold",
  },
  price: {
    margin: "5px 0",
    color: "gray",
  },
  removeBtn: {
    background: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  totalBox: {
    marginTop: "20px",
    padding: "15px",
    borderTop: "2px solid #ddd",
    textAlign: "center",
  },
  checkoutBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    background: "#FF7A00",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Cart;