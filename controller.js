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

const getUser = async (req, res) => {
    try {
        const user = await User.find();
        res.status(200).json(user);
    } catch (error) {
        console.log("User Error", error);
        res.status(500).json({message: error.message});
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({ message: "User not found"});
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.status(200).json(updated);
    } catch (error) {
        console.log("User Error", error);
        res.status(500).json({message: error.message});
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({ message: "User not found"});
        await user.deleteOne();
        res.status(200).json({message: "User Removed"});
    } catch (error) {
        console.log("User Error", error);
        res.status(500).json({message: error.message});
    }
};

module.exports = {createUser, getUser, updateUser, deleteUser};