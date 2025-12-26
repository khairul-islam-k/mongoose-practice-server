const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {type: String, required: true},
        email: {type: String, required: true},
        status: {
            type: String,
            enum: ["pending", "approve"],
            default: "pending"
        }
    },
    {timeStamps: true}
)

module.exports = mongoose.model("user", userSchema);