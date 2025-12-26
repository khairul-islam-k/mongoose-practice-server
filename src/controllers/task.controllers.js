const User = require("../models/user.model");

exports.allUsers = async (req, res) => {
    const result = await User.find();
    res.status(200).json(result);
}

exports.userCreate = async (req, res) => {
    const data = req.body;
    const result = await User.create(data);
    res.status(200).json(result);
}
