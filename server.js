require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth.routes");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "*", // Allow all origins; you can specify your frontend origin in production
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(bodyParser.json());

mongoose
  .connect(
    "mongodb+srv://primedepthlabs:f9j2TqaXwp6azJjL@stock-market.lm1t8.mongodb.net/?retryWrites=true&w=majority&appName=Stock-Market",
    {
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
