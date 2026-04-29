const express = require("express");
const router = express.Router();
const {createUser} = require("./controller")

router.post("/createuser", createUser);
router.get("/football",  (req, res) => { res.send("This is from Football Router") });

module.exports = router;