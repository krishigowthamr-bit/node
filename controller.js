const User = require("./model");

const createUser = async (req, res) => {
    try {
        const {name, email} = req.body;
        const user = await User.create({name, email});
        res.status(201).json(user);
    } catch (error) {
        console.log("User Error", error);
        res.status(500).json({message: error.message});
    }
};

module.exports = {createUser};