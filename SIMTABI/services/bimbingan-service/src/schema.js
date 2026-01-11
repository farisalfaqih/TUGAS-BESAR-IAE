const { gql } = require("graphql-tag");

module.exports = gql`
  type Bimbingan {
    id: ID!
    mahasiswaId: ID!
    dosenId: ID!
    topik: String!
    tanggal: String!
    status: String!
  }

  extend type Query {
    daftarBimbingan: [Bimbingan]
  }

  extend type Mutation {
    ajukanBimbingan(
      dosenId: ID!
      topik: String!
      tanggal: String!
    ): Bimbingan

    responBimbingan(
      id: ID!
      status: String!
    ): Bimbingan
  }
`;
