const user = require("../models/userModel");
const jwt = require("jsonwebtoken");

exports.userRegister = async (req, res) => {
  try {
    const { userName, password, email } = req.body;

    if (userName && password && email) {
      let existUser = await user.findOne({ email });
      if (existUser) {
        res
          .status(409)
          .json({ message: "User with this email id already exist" });
      } else {
        let newUser = new user({ userName, password, email });
        await newUser.save();
        res.status(201).json(newUser);
      }
      // save the data to database
    } else {
      res.status(406).json({ message: "Please fill the fieilds" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let existingUser = await user.findOne({ email });

    if (existingUser) {
      if (existingUser.password == password) {
        // login for successfully login
        let token = jwt.sign(
          { userMail: existingUser.email },
          process.env.jwtSecretKey
        );

        res.status(200).json({ token: token, user: existingUser });
      } else {
        res.status(401).json({ message: "Invalid Password" });
      }
    } else {
      res.status(401).json({ message: "Invalid Email Id" });
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.googleAuth = async (req, res) => {
  const { userName, email, profile } = req.body;
  try {
    let existingUser = await user.findOne({ email });

    if (existingUser) {
      let token = jwt.sign(
        { userMail: existingUser.email },
        process.env.jwtSecretKey
      );

      res.status(200).json({ token: token, user: existingUser });

      // login
    } else {
      // register -first time using

      let newUser = new user({
        userName,
        email,
        profile,
        password: process.env.dummyPswd,
      });

      await newUser.save();
      let token = jwt.sign(
        { userMail: newUser.email },
        process.env.jwtSecretKey
      );
      res.status(201).json({ token: token, user: newUser });
    }
  } catch (error) {
    res.status(500).json(error);
  }
};
