require("dotenv").config();
const cors = require("cors");
const express = require("express");
const mongoConnect = require("./connectDB");
const authRoutes = require("./routes/auth/auth.routes");
const locationRoutes = require("./routes/location/location.routes");
const categoryRoutes = require("./routes/products/category.routes");
const itemRoutes = require("./routes/products/item.routes");
const priceRoutes = require("./routes/products/price.routes");

const app = express();

app.use(
  cors({
    origin: "*", // Allow all origins; you can specify your frontend origin in production
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
mongoConnect();

app.use("/health", (req, res) => {
  res.send("Working");
});
app.use("/api/auth", authRoutes);
app.use("/api/location", locationRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/item", itemRoutes);
app.use("/api/price", priceRoutes);

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
