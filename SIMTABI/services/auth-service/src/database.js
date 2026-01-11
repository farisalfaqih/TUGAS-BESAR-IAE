const mongoose = require('mongoose');

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI belum diset di environment variable');
  }

  try {
    await mongoose.connect(mongoUri);

    console.log('Koneksi MongoDB auth-service berhasil');
  } catch (error) {
    console.error('Gagal koneksi MongoDB:', error.message);
    process.exit(1);
  }
}

module.exports = connectDatabase;
