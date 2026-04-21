const express = require("express");
const { sendMail } = require("../controllers/cartController");

const router = express.Router();

router.post("/send", sendMail);

module.exports = router;