function Orders({ orders }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((item, index) => (
          <div key={index} style={styles.card}>
            {item.type === "subscription" ? (
              <>
                <h3>{item.providerName}</h3>
                <p>{item.plan} Plan</p>
              </>
            ) : (
              <h3>{item.name}</h3>
            )}

            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
  },
};

export default Orders;