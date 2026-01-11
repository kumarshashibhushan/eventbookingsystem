require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
require("./workers/queueWorker"); // Start queue workers

connectDB();

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
