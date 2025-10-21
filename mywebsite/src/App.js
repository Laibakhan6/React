import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h3 style={{ textAlign: "center" }}>⏳ Loading users...</h3>;
  if (error) return <h3 style={{ color: "red", textAlign: "center" }}>❌ {error}</h3>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>👥 User List</h2>
      <ul style={styles.list}>
        {users.map((user) => (
          <li key={user.id} style={styles.listItem}>
            <h3 style={styles.name}>{user.name}</h3>
            <p style={styles.email}>{user.email}</p>
            <p style={styles.company}>🏢 {user.company.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "16px",
    background: "#f7f9fc",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  name: {
    margin: 0,
    color: "#0078ff",
  },
  email: {
    margin: "5px 0",
    color: "#555",
    fontSize: "14px",
  },
  company: {
    margin: 0,
    fontSize: "13px",
    color: "#777",
  },
};

// hover effect (inline CSS doesn’t support :hover, so we use a trick in index.css)
export default App;