const mongoose = require("mongoose");
mongoose.set("strictQuery", true);
async function connectToMongoDB(url) {
  return mongoose.connect(mongodb://admin:secret@localhost:27017/yourDatabaseName);
}

module.exports = {
  connectToMongoDB,
};
