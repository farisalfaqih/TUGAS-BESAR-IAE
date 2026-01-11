const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/user_service";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Koneksi MongoDB user-service berhasil");
  })
  .catch((err) => {
    console.error("Gagal koneksi MongoDB user-service:", err.message);
  });

module.exports = mongoose;
