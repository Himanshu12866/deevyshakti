const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema(
    {
        product: {
            type: String,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["Booked", "Manufactured", "Completed"],
            default: "Booked",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Booking", bookingSchema);