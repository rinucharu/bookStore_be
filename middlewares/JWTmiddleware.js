// check for token in yhe req.header
// if not token is avslisble res.status(406).json("please login")
// if token : import jwt
// use jwt.verify method using secret key
// if token is verified :- go to the controller using next ()
// if token is not verified : res.status(401).json(invalid token)

const jwt = require("jsonwebtoken");

const jwtmiddleWare = (req, res, next) => {
  // console.log("inside jwt middleware ");

  //avoid to bearer word
  let token = req.headers.authorization.split(" ")[1];

  if (token) {
    try {
      let tokenVerify = jwt.verify(token, process.env.jwtSecretKey);
      req.user = tokenVerify;
      next();
    } catch (error) {
      res.status(401).json({ message: "invalid token" });
    }
  } else {
    res.status(406).json({ message: "please Login" });
  }

  // token=beareer
};

module.exports = jwtmiddleWare;
