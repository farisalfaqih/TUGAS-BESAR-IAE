import { Link } from "react-router-dom";

const Sidebar = () => {
  const role = localStorage.getItem("role");

  return (
    <aside className="w-64 bg-white/80 backdrop-blur border-r p-6">
      <h2 className="font-bold text-xl mb-6">SIMTABI</h2>

      {role === "mahasiswa" && (
        <>
          <Link to="/mahasiswa" className="block mb-3 hover:font-semibold">
            Dashboard
          </Link>
          <Link to="/mahasiswa/ajukan" className="block hover:font-semibold">
            Ajukan Bimbingan
          </Link>
        </>
      )}

      {role === "dosen" && (
        <Link to="/dosen" className="block hover:font-semibold">
          Dashboard Dosen
        </Link>
      )}
    </aside>
  );
};

export default Sidebar;
