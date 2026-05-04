const express = require("express");
const router = express.Router();
const {createUser, getUser, updateUser, deleteUser} = require("./controller")

router.post("/createuser", createUser);
router.get("/football",  (req, res) => { res.send("This is from Football Router") });
router.get("/getuser", getUser);
router.put("/updateuser/:id", updateUser);
router.delete("/deleteuser/:id", deleteUser);


module.exports = router;