require("dotenv").config();
const { ApolloServer } = require("@apollo/server");
const { ApolloGateway } = require("@apollo/gateway");
const { startStandaloneServer } = require("@apollo/server/standalone");

async function startServer() {
  const gateway = new ApolloGateway({
    serviceList: [
      { name: "auth", url: "http://localhost:4001/graphql" },
      { name: "user", url: "http://localhost:4002/graphql" },
    ],
    buildService({ url }) {
      const { RemoteGraphQLDataSource } = require("@apollo/gateway");
      return new RemoteGraphQLDataSource({
        url,
        willSendRequest({ request, context }) {
          if (context.authorization) {
            request.http.headers.set(
              "authorization",
              context.authorization
            );
          }
        },
      });
    },
  });

  const server = new ApolloServer({ gateway });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => ({
      authorization: req.headers.authorization || "",
    }),
  });

  console.log(`🚀 Gateway berjalan di ${url}`);
}

startServer();
