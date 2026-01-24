module.exports = {
  ci: {
    collect: {
      url: ["http://localhost:3000/"],
      startServerCommand: "bun start",
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
