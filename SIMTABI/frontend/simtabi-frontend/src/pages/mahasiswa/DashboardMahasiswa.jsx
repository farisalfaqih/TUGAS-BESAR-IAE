import { useNavigate } from "react-router-dom";

export default function DashboardMahasiswa() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard Mahasiswa</h2>
        <p>Pengajuan dan status bimbingan skripsi</p>

        <table>
          <thead>
            <tr>
              <th>Dosen</th>
              <th>Jadwal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dr. Andi Wijaya</td>
              <td>Senin, 10.00</td>
              <td><span className="badge pending">Pending</span></td>
            </tr>
            <tr>
              <td>Dr. Siti Rahma</td>
              <td>Rabu, 13.00</td>
              <td><span className="badge approved">Approved</span></td>
            </tr>
          </tbody>
        </table>

        <button
          className="primary-btn"
          onClick={() => navigate("/mahasiswa/ajukan")}
        >
          Ajukan Bimbingan
        </button>
      </div>
    </div>
  );
}
