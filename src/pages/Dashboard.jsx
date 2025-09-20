import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
      <h1>Bienvenue sur ton Dashboard 🎉</h1>
      <p>Choisis une action :</p>

      <div style={{ marginTop: "30px" }}>
        <button onClick={() => navigate("/qcm")}>📚 Voir les QCM</button>
        <button onClick={() => navigate("/grades")} style={{ marginLeft: "10px" }}>
          📝 Voir mes notes
        </button>
        <button onClick={() => navigate("/users")} style={{ marginLeft: "10px" }}>
          👥 Voir les utilisateurs
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
