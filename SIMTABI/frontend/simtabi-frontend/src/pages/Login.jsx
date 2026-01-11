const Login = () => {
  const loginMahasiswa = () => {
    localStorage.setItem("token", "dummy");
    localStorage.setItem("role", "mahasiswa");
    window.location.href = "/mahasiswa";
  };

  const loginDosen = () => {
    localStorage.setItem("token", "dummy");
    localStorage.setItem("role", "dosen");
    window.location.href = "/dosen";
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white/80 backdrop-blur p-10 rounded-xl shadow w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login SIMTABI</h2>

        <button
          onClick={loginMahasiswa}
          className="w-full mb-3 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
        >
          Login Mahasiswa
        </button>

        <button
          onClick={loginDosen}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
        >
          Login Dosen
        </button>
      </div>
    </div>
  );
};

export default Login;
