const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db"); // File này nằm trong src theo ảnh của bạn

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
// Thêm dòng này vào server.js

app.use("/api/categories", require("./routes/categoryRoutes"));
// Routes - Sửa lại đường dẫn khớp 100% với tên file trong ảnh của bạn
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/orders", require("./routes/order.route")); // Có dấu chấm

// Khởi chạy server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});