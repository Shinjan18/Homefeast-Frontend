function Feedback() {
  return (
    <div style={styles.container}>
      <h1>Feedback</h1>
      <textarea placeholder="Write your feedback..." style={styles.textarea} />
      <br />
      <button style={styles.btn}>Submit</button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  textarea: {
    width: "300px",
    height: "100px",
    marginTop: "10px",
  },
  btn: {
    marginTop: "10px",
    padding: "10px 20px",
    background: "#FF7A00",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Feedback;