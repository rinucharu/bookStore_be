const multer = require("multer");

const storage = multer.diskStorage({
  // path to store the file
  destination: (req, file, callBack) => {
    callBack(null, "./uploads");
  },

  filename: (req, file, callBack) => {
    let date = Date.now();
    callBack(null, `BookStore-${date}-${file.originalname}`);
  },
});

const fileFilter = (req, file, callBack) => {
  if (
    file.mimetype == "image/png" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image/jpg"
  ) {
    // return true to callback
    callBack(null, true);
  } else {
    // throw the error
    callBack(null, false);
    return callBack(new Error("Please upload png/jpeg/jpg images "));
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
