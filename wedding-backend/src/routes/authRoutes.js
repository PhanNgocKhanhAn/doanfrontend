const express = require("express");
const router = express.Router();
// Import chính xác các hàm từ Controller
const { registerUser, loginUser } = require("../controllers/authController");

// Đăng ký: POST http://localhost:5000/api/auth/register
router.post("/register", registerUser);

// Đăng nhập: POST http://localhost:5000/api/auth/login
router.post("/login", loginUser);

module.exports = router;