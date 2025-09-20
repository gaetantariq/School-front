import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import QcmList from "./pages/QcmList";
import QcmDetail from "./pages/QcmDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/qcm" element={<QcmList />} />
        <Route path="/qcm/:id" element={<QcmDetail />} /> {/* détail d’un QCM */}
      </Routes>
    </Router>
  );
}

export default App;
