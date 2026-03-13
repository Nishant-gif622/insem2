import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (name === "" || password === "") {
      alert("Please enter name and password");
    } else {
      alert("Login Successful");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <h2 style={styles.heading}>Welcome to Login Page</h2>
        <input type="text" placeholder="Enter Name"value={name} onChange={(e) => setName(e.target.value)} style={styles.input}/>
        <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)}style={styles.input}/>
        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ea4438, #fdbcbc)",
    fontFamily: "Arial",
  },

  loginBox: {
    background: "white",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    width: "300px",
    textAlign: "center",
  },

  heading: {
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #d81616",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "5px",
    border: "none",
    background: "#5c1bea",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;