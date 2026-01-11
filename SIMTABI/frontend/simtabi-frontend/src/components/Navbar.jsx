import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div>
        <strong>SIMTABI</strong>
        <Link to="/mahasiswa">Mahasiswa</Link>
        <Link to="/dosen">Dosen</Link>
      </div>
      <button
        className="logout-btn"
        onClick={() => navigate("/login")}
      >
        Logout
      </button>
    </div>
  );
}
