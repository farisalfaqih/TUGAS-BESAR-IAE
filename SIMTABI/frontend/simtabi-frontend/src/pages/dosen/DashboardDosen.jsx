import "../../styles/App.css";

function DashboardDosen() {
  const permintaan = [
    {
      nama: "Andi Pratama",
      nim: "202011001",
      jadwal: "Senin, 10.00",
      status: "Menunggu",
    },
    {
      nama: "Siti Rahma",
      nim: "202011002",
      jadwal: "Rabu, 13.00",
      status: "Disetujui",
    },
  ];

  return (
    <div className="content">
      <h1>Dashboard Dosen</h1>
      <p>Daftar permintaan bimbingan mahasiswa</p>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>NIM</th>
              <th>Jadwal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {permintaan.map((item, index) => (
              <tr key={index}>
                <td>{item.nama}</td>
                <td>{item.nim}</td>
                <td>{item.jadwal}</td>
                <td>
                  <span
                    className={
                      item.status === "Disetujui"
                        ? "badge success"
                        : "badge warning"
                    }
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardDosen;
