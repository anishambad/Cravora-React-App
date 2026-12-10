const mongoose = require("mongoose");

let connection;

module.exports.connectDb = () => {
  if (!process.env.MONGO_URI) {
    return Promise.reject(new Error("MONGO_URI is missing"));
  }

  if (!connection) {
    connection = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .then(() => console.log("DB connected"))
      .catch((error) => {
        connection = undefined;
        throw error;
      });
  }

  return connection;
};