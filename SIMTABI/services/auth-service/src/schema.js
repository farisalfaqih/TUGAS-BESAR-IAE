const { gql } = require("graphql-tag");

const typeDefs = gql`
  type User @key(fields: "id") {
    id: ID!
    email: String!
  }

  type Query {
    me: User
  }

  type Mutation {
    login(email: String!, password: String!): String
    logout: Boolean
  }
`;

module.exports = typeDefs;
