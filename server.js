require("dotenv").config();
const cors = require("cors");
const express = require("express");
const path = require("path");
const mongoConnect = require("./connectDB");
const authRoutes = require("./routes/auth/auth.routes");
const itemRoutes = require("./routes/products/item.routes");
const orderRoutes = require("./routes/customer/order.routes");
const priceRoutes = require("./routes/products/price.routes");
const packageRoutes = require("./routes/package/package.routes");
const HostRoutes = require("./routes/setting/hosts/hosts.routes");
const locationRoutes = require("./routes/location/location.routes");
const categoryRoutes = require("./routes/products/category.routes");
const customerRoutes = require("./routes/customer/customer.routes");
const TemplateRotes = require("./routes/templates/templates.routes");
const callTaskRoutes = require("./routes/call-task/call-task.routes");
const newsRoutes = require("./routes/news-video/newsAndVideo.routes");
const featureRoutes = require("./routes/access-control/feature.routes");
const supplierRoutes = require("./routes/supplier-manufacture/supplier.routes");
const accessControlRoutes = require("./routes/access-control/access-control.routes");
const manufactureRoutes = require("./routes/supplier-manufacture/manufacture.routes");
const addgroupRoutes = require("./routes/group/add-groupRoutes");
const notificationRoutes = require("./routes/notification/notification.Routes");



const app = express();

app.use(
  cors({
    origin: "*", // Allow all origins; you can specify your frontend origin in production
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
mongoConnect();

app.get("/health", (req, res) => {
  res.send("Working");
});
app.use("/api/auth", authRoutes);
app.use("/api/item", itemRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/price", priceRoutes);
app.use("/api/feature", featureRoutes);
app.use("/api/package", packageRoutes);
app.use("/api/templates", TemplateRotes);
app.use("/api/location", locationRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/supplier", supplierRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/setting/hosts", HostRoutes);
app.use("/api/manufacture", manufactureRoutes);
app.use("/api/access-control", accessControlRoutes);
app.use("/api/call-tasks", callTaskRoutes);
app.use("/api/add-groups",addgroupRoutes);
app.use('/api/notifications', notificationRoutes);  
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
