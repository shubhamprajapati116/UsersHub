const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { name, email, gender, dob, password } = req.body;
    const profilephoto = req.file ? req.file.filename : "";

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    } else if (!email) {
      return res.status(400).json({ message: "email is required" });
    } else if (!gender) {
      return res.status(400).json({ message: "gender is required" });
    } else if (!password) {
      return res.status(400).json({ message: "password is required" });
    } else if (!dob) {
      return res.status(400).json({ message: "dob is required" });
    }
    const existingemail = await User.findOne({
      email: email.toLowerCase(),
    });
    if (existingemail) {
      return res.status(400).json({
        message: "email allready exist",
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedpassword,
      gender,
      dob,
      name,
      profilephoto,
    });
    return res.status(201).json({
      message: "Registration complete",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gender: user.gender,
        dob: user.dob,
        profilephoto: user.profilephoto,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("invalid server side issue", err);
    res.status(500).json({
      message: "invalid server issue",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({
        message: "email is required",
      });
    }
    if (!password) {
      return res.status(400).json({
        message: " password is required",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email ",
      });
    }
    const ismatch = await bcrypt.compare(password, user.password);

    if (!ismatch) {
      return res.status(400).json({
        message: "invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    const userdata = user.toObject();
    delete userdata.password;
    console.log("login sucess");
    return res.status(200).json({
      message: "login succesfully",
      token,
      user: userdata,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "server error",
    });
  }
};


module.exports = {
  register,
  login,
};
