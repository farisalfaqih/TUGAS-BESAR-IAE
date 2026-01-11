const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const redis = require("./redis");
const { generateToken } = require("./utils/jwt");

/**
 * Dummy user (mock)
 * Untuk tahap awal federation testing
 */
const users = [
  {
    id: "1",
    nama: "Admin SIMTABI",
    email: "admin@simtabi.ac.id",
    password: bcrypt.hashSync("admin123", 10),
  },
];

const resolvers = {
  Query: {
    /**
     * Dipanggil lewat gateway
     * Mengandalkan context dari server.js
     */
    me: (_, __, context) => {
      if (!context.user) return null;
      return context.user;
    },
  },

  Mutation: {
    /**
     * LOGIN
     * Return: String (JWT)
     */
    login: async (_, { email, password }) => {
      const user = users.find((u) => u.email === email);
      if (!user) {
        throw new Error("User tidak ditemukan");
      }

      const validPassword = await bcrypt.compare(
        password,
        user.password
      );

      if (!validPassword) {
        throw new Error("Password salah");
      }

      // 🔐 JWT dibuat di util terpusat
      const token = generateToken({
        id: user.id,
        email: user.email,
      });

      return token;
    },

    /**
     * LOGOUT
     * Token dimasukkan ke Redis blacklist
     */
    logout: async (_, __, context) => {
      if (!context.token) {
        throw new Error("Token tidak ditemukan");
      }

      const decoded = jwt.decode(context.token);
      if (!decoded || !decoded.exp) {
        throw new Error("Token tidak valid");
      }

      const ttl = decoded.exp - Math.floor(Date.now() / 1000);
      if (ttl > 0) {
        await redis.set(
          `blacklist:${context.token}`,
          "true",
          "EX",
          ttl
        );
      }

      return true;
    },
  },
};

module.exports = resolvers;
