const users = [
  {
    id: "1",
    email: "admin@simtabi.ac.id",
    nama: "Admin SIMTABI",
  },
];

const resolvers = {
  User: {
    __resolveReference(reference) {
      return users.find((user) => user.id === reference.id);
    },
  },

  Query: {
    userById: (_, { id }) => {
      return users.find((user) => user.id === id) || null;
    },
  },
};

module.exports = resolvers;
