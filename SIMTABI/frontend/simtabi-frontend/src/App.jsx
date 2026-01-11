import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";

/* Layout */
import MainLayout from "./layouts/MainLayout";

/* Pages */
import Login from "./pages/Login";
import DashboardMahasiswa from "./pages/mahasiswa/DashboardMahasiswa";
import AjukanBimbingan from "./pages/mahasiswa/AjukanBimbingan";
import DashboardDosen from "./pages/dosen/DashboardDosen";

/* Auth */
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* ================= LOGIN ================= */}
        <Route path="/login" element={<Login />} />

        {/* ================= MAHASISWA ================= */}
        <Route
          path="/mahasiswa"
          element={
            <ProtectedRoute role="mahasiswa">
              <MainLayout role="mahasiswa" />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardMahasiswa />} />
          <Route path="ajukan" element={<AjukanBimbingan />} />
        </Route>

        {/* ================= DOSEN ================= */}
        <Route
          path="/dosen"
          element={
            <ProtectedRoute role="dosen">
              <MainLayout role="dosen" />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardDosen />} />
        </Route>

        {/* ================= DEFAULT ================= */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
