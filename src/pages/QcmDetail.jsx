import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function QcmDetail() {
  const { id } = useParams(); // id du QCM depuis l'URL
  const [qcm, setQcm] = useState(null);
  const [answers, setAnswers] = useState({}); // stocke les réponses choisies
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchQcm = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3000/qcm/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setQcm(data);
      } catch (err) {
        console.error("Erreur lors du fetch du QCM", err);
      }
    };

    fetchQcm();
  }, [id]);

  const handleAnswerChange = (questionId, answerId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = 1; // 🔥 à remplacer par l'id réel de l'utilisateur connecté (plus tard)

      // envoie chaque réponse au backend
      for (let questionId in answers) {
        await fetch(`http://localhost:3000/qcm/${id}/answer`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            questionId,
            answerId: answers[questionId],
          }),
        });
      }

      // récupère le score
      const res = await fetch(
        `http://localhost:3000/qcm/${id}/score?userId=${userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Erreur lors de la soumission des réponses", err);
    }
  };

  if (!qcm) {
    return <p style={{ color: "white" }}>Chargement...</p>;
  }

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2>{qcm.title}</h2>
      {qcm.questions?.map((q) => (
        <div key={q.id} style={{ marginBottom: "20px" }}>
          <h4>❓ {q.question_text}</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {q.answers?.map((ans) => (
              <li key={ans.id}>
                <label>
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={ans.id}
                    checked={answers[q.id] === ans.id}
                    onChange={() => handleAnswerChange(q.id, ans.id)}
                  />
                  {ans.answer_text}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#00BFFF",
          border: "none",
          borderRadius: "5px",
          color: "white",
          cursor: "pointer",
        }}
      >
        Envoyer mes réponses
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>📊 Résultat</h3>
          <p>
            Score : {result.score} / {result.total}
          </p>
        </div>
      )}
    </div>
  );
}

export default QcmDetail;
