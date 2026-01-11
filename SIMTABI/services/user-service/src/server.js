require("dotenv").config();
const { ApolloServer } = require("@apollo/server");
const { buildSubgraphSchema } = require("@apollo/subgraph");
const { startStandaloneServer } = require("@apollo/server/standalone");

const typeDefs = require("./schema");
const resolvers = require("./resolver");

async function startServer() {
  const server = new ApolloServer({
    schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: process.env.PORT || 4002 },
    context: async ({ req }) => {
      const auth = req.headers.authorization || "";
      return { token: auth };
    },
  });

  console.log(`User Service berjalan di ${url}`);
}

startServer();
