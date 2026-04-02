function About() {
  return (
    <div style={styles.container}>
      <h1>About HomeFeast</h1>
      <p>
        HomeFeast connects users with local home cooks to provide fresh,
        hygienic, and affordable homemade meals.
      </p>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
};

export default About;