const { gql } = require("graphql-tag");

const typeDefs = gql`
  extend type User @key(fields: "id") {
    id: ID! @external
    email: String @external
    nama: String
  }

  extend type Query {
    user(id: ID!): User
  }
`;

module.exports = typeDefs;
