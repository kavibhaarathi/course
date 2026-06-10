function Course() {
  const card = {
    width: "300px",
    height: "450px",
    border: "1px solid black",
    backgroundColor: "lightblue",
    borderRadius: "10px",
    textAlign: "center",
    padding: "10px",
    margin: "20px",
    display: "inline-block",
  };
  const img = {
    width: "100%",
    height: "200px",
  };
  const buttonStyle = {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
  };
  return (
    <div style={card}>
      <img
        src="https://data-flair.training/wp-content/uploads/2020/06/free-python-certification-course-thumbnail.webp"
        style={img}
      />
      <h1 style={{ fontSize: "24px" }}>Python Programming</h1>
      <p>Instructor: Dr. Angela Yu</p>
      <p>Duration: 50 Hours</p>
      <p>Rating: ⭐ 4.9</p>
      <p>Price: 499/-</p>
      <button style={buttonStyle}>Enroll Now</button>
    </div>
  );
}
export default Course;