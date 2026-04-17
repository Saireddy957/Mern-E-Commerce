const express = require("express")
const Cart = require("../models/Cart")
const { protect } = require("../middleware/authMiddleware")
const router = express.Router()

router.post("/", protect, async (req, res) => {
    try {
        const { productId } = req.body
        if (!productId) {
            return res.status(400).json({ message: "productId is required" })
        }

        let cart = await Cart.findOne({ user: req.user.id })
        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [] })
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        )

        if (existingItem) {
            existingItem.quantity += 1
        } else {
            cart.items.push({ product: productId, quantity: 1 })
        }

        await cart.save()
        return res.status(201).json({ message: "Added to cart" })
    } catch (err) {
        return res.status(500).json({ message: `error from cart ${err}` })
    }
})

router.get("/", protect, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate(
            "items.product"
        )
        return res.status(200).json(cart || { user: req.user.id, items: [] })
    } catch (err) {
        return res.status(500).json({ message: `error from cart get route ${err}` })
    }
})

module.exports = router