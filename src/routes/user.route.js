const express = require("express");
const router = express.Router();
const {
    allUsers,
    userCreate
} = require("../controllers/task.controllers");


router.post("/", userCreate);
router.get("/", allUsers);

module.exports = router;