const User = require("../models/user");
const getprofile = async (req, res) => {
  try {
    const userid = req.user.id;
    const user = await User.findById(userid).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "user not found please try again",
      });
    }

    return res.status(200).json({
      message: "access profile",
      user,
    });
  } catch {
    return res.status(500).json({
      message: "invalid :server isssue",
    });
  }
};

const updateprofile = async (req, res) => {
  const userid = req.user.id;
  const { name, email, gender, dob, phone, country, state, city, bio } =
    req.body;
  const profilephoto = req.file ? req.file.filename : "";
  try {
    const user = await User.findById(userid);
    if (!user) {
      return res.status(404).json({
        message: "user not found please try again",
      });
    }

    const existdbemail = await User.findOne({ email: email.toLowerCase() });
    if (existdbemail && existdbemail._id.toString() !== userid) {
      return res.status(400).json({
        message: "email already exists",
      });
    }
    user.name = name || user.name;
    user.email = email || user.email;
    user.gender = gender || user.gender;
    user.dob = dob || user.dob;
    user.phone = phone || user.phone;
    user.country = country || user.country;
    user.state = state || user.state;
    user.city = city || user.city;
    user.bio = bio || user.bio;
    if (profilephoto) {
      user.profilephoto = profilephoto;
    }

    await user.save();
    const userObj = user.toObject();
    delete userObj.password; // Remove the password field from the user object
    return res.status(200).json({
      message: "profile updated successfully",
      user: userObj,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({
      message: "An error occurred while updating the profile",
    });
  }
};

module.exports = {
  getprofile,
  updateprofile,
};
