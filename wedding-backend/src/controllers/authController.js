const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Hàm tạo Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Đăng ký tài khoản mới
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email đã tồn tại" });
        }
        const user = await User.create({ name, email, password });
        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id),
            });
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi đăng ký" });
    }
};

// @desc    Đăng nhập
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await user.comparePassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin, // Quan trọng: Trả về quyền Admin để Token ghi nhận
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: "Sai email hoặc mật khẩu" });
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi đăng nhập" });
    }
};

// XUẤT CÁC HÀM ĐỂ ROUTE CÓ THỂ SỬ DỤNG
module.exports = { registerUser, loginUser };