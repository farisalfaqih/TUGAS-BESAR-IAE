require("dotenv").config();
const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const { buildSubgraphSchema } = require("@apollo/subgraph");
const jwt = require("jsonwebtoken");

const typeDefs = require("./schema");
const resolvers = require("./resolver");

async function startServer() {
  const app = express();

  const server = new ApolloServer({
    schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
    context: async ({ req }) => {
      const authHeader = req.headers.authorization || "";
      const token = authHeader.replace("Bearer ", "");

      if (!token) return {};

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return {
          user: decoded,
          token,
        };
      } catch (err) {
        return {};
      }
    },
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  const PORT = process.env.PORT || 4001;
  app.listen(PORT, () => {
    console.log(`Auth Service berjalan di http://localhost:${PORT}/graphql`);
  });
}

startServer();
