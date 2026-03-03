const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");
const { notFound, errorHandler } = require("./src/middlewares/errorMiddleware");

dotenv.config();
connectDB();

const app = express();

// Middlewares quan trọng
app.use(cors()); // Cho phép Frontend (4200) truy cập API
app.use(express.json()); // Đọc dữ liệu JSON từ body request

// Khai báo các Routes
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/services", require("./src/routes/serviceRoutes"));
app.use("/api/bookings", require("./src/routes/bookingRoutes"));
// Đảm bảo có route cho đơn hàng (Orders)
app.use("/api/orders", require("./src/routes/orderRoutes"));

// Middleware xử lý lỗi
app.use(notFound);
app.use(errorHandler);

// Khởi chạy server tại cổng 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});