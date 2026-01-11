import { createContext, useContext, useState } from "react";

const BimbinganContext = createContext();

const initialData = [
  {
    id: 1,
    mahasiswa: "Andi Wijaya",
    topik: "Sistem Informasi Akademik",
    jadwal: "Senin, 10:00",
    status: "pending",
  },
  {
    id: 2,
    mahasiswa: "Budi Santoso",
    topik: "Monitoring Skripsi",
    jadwal: "Rabu, 13:00",
    status: "pending",
  },
];

export function BimbinganProvider({ children }) {
  const [bimbingan, setBimbingan] = useState(initialData);

  const updateStatus = (id, status) => {
    setBimbingan((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <BimbinganContext.Provider value={{ bimbingan, updateStatus }}>
      {children}
    </BimbinganContext.Provider>
  );
}

export const useBimbingan = () => useContext(BimbinganContext);
