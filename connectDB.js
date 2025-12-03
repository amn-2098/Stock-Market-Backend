const { default: mongoose } = require("mongoose");

const mongoUrl =
  "mongodb+srv://primedepthlabs:f9j2TqaXwp6azJjL@stock-market.lm1t8.mongodb.net/TCS";

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUrl);
    console.log(mongoUrl,"mongoUrl")
    console.log("Connected to MongoDB Successfully");
  } catch (error) {
    console.log("Connection Error: ", error.message);
  }
};

module.exports = connectDB;
