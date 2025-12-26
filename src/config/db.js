const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://mongooseApp:BjcXe08VXHYKr9Gs@cluster0.rodv5np.mongodb.net/mongooseTest?appName=Cluster0");
        console.log("MongoDB connected");
    } catch (error) {
        console.log("MongoDB connection",error);
    }
}

module.exports = connectDB;