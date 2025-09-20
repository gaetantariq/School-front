import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/users")
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
      <h1>👤 Liste des utilisateurs</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li key={u.id} style={{ margin: "10px 0" }}>
            {u.name} — {u.email} ({u.role})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UsersPage;
