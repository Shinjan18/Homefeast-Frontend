function Login() {
  return (
    <div style={styles.container}>
      <h1>Login</h1>
      <input type="email" placeholder="Email" style={styles.input} />
      <input type="password" placeholder="Password" style={styles.input} />
      <button style={styles.btn}>Login</button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "250px",
  },
  btn: {
    padding: "10px 20px",
    background: "#FF7A00",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Login;