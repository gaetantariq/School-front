import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function GradesPage() {
  const [grades, setGrades] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/grades")
      .then(setGrades)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Notes</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {grades.map((g) => (
          <li key={g.id}>
            {g.student} : {g.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GradesPage;
