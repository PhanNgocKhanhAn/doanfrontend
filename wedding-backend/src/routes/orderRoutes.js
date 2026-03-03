const express = require("express");
const router = express.Router();
// Import Model Order
const Order = require("../models/orderModel");

/**
 * @route   POST /api/orders
 * @desc    Tạo đơn hàng mới từ khách hàng
 */
router.post("/", async (req, res, next) => {
    try {
        const order = new Order(req.body);
        const savedOrder = await order.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        next(error);
    }
});

/**
 * @route   GET /api/orders
 * @desc    Lấy danh sách tất cả đơn hàng (Admin)
 */
router.get("/", async (req, res, next) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
});

/**
 * @route   PATCH /api/orders/:id/status
 * @desc    Cập nhật trạng thái đơn hàng (Fix lỗi 404 Not Found)
 */
router.patch("/:id/status", async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Cập nhật trạng thái trong MongoDB
        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { status: status },
            { new: true } // Trả về dữ liệu mới sau khi cập nhật
        );

        if (!updatedOrder) {
            return res.status(404).json({ message: "Không tìm thấy đơn hàng!" });
        }

        res.json(updatedOrder);
    } catch (error) {
        next(error);
    }
});

module.exports = router;