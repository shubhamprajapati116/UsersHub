const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const verifytoken = require("../middleware/verifyToken");
const { register, login } = require("../Controller/authController");
const { getprofile,updateprofile } = require("../Controller/profileController");
router.post("/api/register", upload.single("profilephoto"), register);
router.post("/api/login", login);
router.get("/api/getprofile", verifytoken, getprofile);
router.put(
  "/api/edit-profile",
  verifytoken,
  upload.single("profilephoto"),
  updateprofile,
);
module.exports = router;
