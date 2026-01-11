let bimbinganData = [];

module.exports = {
  Query: {
    daftarBimbingan: () => bimbinganData
  },

  Mutation: {
    ajukanBimbingan: (_, { dosenId, topik, tanggal }, context) => {
      const newData = {
        id: String(bimbinganData.length + 1),
        mahasiswaId: context.user?.id || "1",
        dosenId,
        topik,
        tanggal,
        status: "PENDING"
      };

      bimbinganData.push(newData);
      return newData;
    },

    responBimbingan: (_, { id, status }) => {
      const data = bimbinganData.find(b => b.id === id);
      if (!data) return null;

      data.status = status;
      return data;
    }
  }
};
