import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function QcmList() {
  const [qcms, setQcms] = useState([]);

  useEffect(() => {
    const fetchQcms = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:3000/qcm", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setQcms(data);
      } catch (err) {
        console.error("Erreur lors du fetch des QCM", err);
      }
    };

    fetchQcms();
  }, []);

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2>📘 Liste des QCM</h2>
      <ul>
        {qcms.map((qcm) => (
          <li key={qcm.id}>
            <Link to={`/qcm/${qcm.id}`} style={{ color: "#00BFFF" }}>
              {qcm.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QcmList;
