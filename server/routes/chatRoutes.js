const express = require("express");
const router = express.Router();
const { chatReply } = require("../controllers/chatController");

router.post("/chat", chatReply);

module.exports = router;
