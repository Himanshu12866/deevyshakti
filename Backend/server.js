const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const Booking = require("./models/Booking");
const app = express();
app.use(cors());
app.use(express.json());
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin123") {
        return res.json({
            success: true,
            message: "Login Successful",
        });
    }

    res.status(401).json({
        success: false,
        message: "Invalid Credentials",
    });
});


app.post("/bookings", async (req, res) => {
    try {
        const { product, quantity } = req.body;

        const booking = await Booking.create({
            product,
            quantity,
        });

        res.json(booking);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});


app.get("/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find().sort({
            createdAt: -1,
        });

        res.json(bookings);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});


app.put("/bookings/:id/manufacture", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            {
                status: "Manufactured",
            },
            {
                new: true,
            }
        );

        res.json(booking);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});


app.put("/bookings/:id/complete", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            {
                status: "Completed",
            },
            {
                new: true,
            }
        );

        res.json(booking);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});

app.get("/history", async (req, res) => {
    try {
        const history = await Booking.find({
            status: "Completed",
        }).sort({
            updatedAt: -1,
        });

        res.json(history);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server Running on Port ${process.env.PORT}`);
});