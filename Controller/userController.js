import User from "../Models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerController = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(406).json("user already exists");
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        profile: "",
      });
      res.status(201).json(newUser);
    }
  } catch (error) {
    res.status(401).json(error.message);
  }
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      const isPassword = await bcrypt.compare(password, user.password);
      if (isPassword) {
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        res.status(201).json({ token, user });
      } else {
        res.status(404).json("Invalid Password");
      }
    } else {
      res.status(404).json("User not found with this email");
    }
  } catch (error) {
    res.status(401).json(error.message);
  }
};

export const updateProfileController = async (req, res) => {
  const userId = req.userId;
  const { profile } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      { _id: userId },
      { profile },
      { new: true }
    );
    res.status(201).json(updatedUser);
  } catch (error) {
    res.status(401).json(error.message);
  }
};


export const getAllUserListController=async(req,res)=>{
    try {
        const allUser=await User.find({role:"User"})
        res.status(201).json(allUser)
    } catch (error) {
        res.status(401).json(error.message)
    }
}