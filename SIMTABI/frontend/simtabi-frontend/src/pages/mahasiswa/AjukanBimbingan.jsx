const AjukanBimbingan = () => {
  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Ajukan Bimbingan</h2>

      <div className="bg-white/80 backdrop-blur p-6 rounded-xl shadow w-1/2">
        <label className="block mb-2">Pilih Dosen</label>
        <select className="w-full border p-2 rounded mb-4">
          <option>Dosen A</option>
          <option>Dosen B</option>
        </select>

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          Ajukan
        </button>
      </div>
    </>
  );
};

export default AjukanBimbingan;
