const express = require("express");
const { userRegister } = require("./controllers/authController");
const authController = require("./controllers/authController");
const jwtmiddleWare = require("./middlewares/JWTmiddleware");
const upload = require("./middlewares/multerMiddleWare");
const bookController = require("./controllers/bookController");
const userController = require("./controllers/userController");
const jobController = require("./controllers/jobController");
const applicantController = require("./controllers/applicantController");
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", authController.loginUser);
router.post("/googleAuth", authController.googleAuth);
router.post(
  "/createBooks",
  jwtmiddleWare,
  upload.array("bookImages"),
  bookController.addBook
);
router.get("/getAllBooks", jwtmiddleWare, bookController.getAllBook);
router.get("/getHomeBooks", bookController.getHomeBooks);
router.put(
  "/:id/updateUser",
  jwtmiddleWare,
  upload.single("profile"),
  userController.editUser
);
router.get("/getUserBooks", jwtmiddleWare, bookController.getUserBooks);
router.get("/:id/getSingleBook", jwtmiddleWare, bookController.getSingleBook);

router.get("/allUser", jwtmiddleWare, userController.getAllUsers);

router.post("/createJob", jwtmiddleWare, jobController.createJob);
router.get("/getAllJobs", jwtmiddleWare, jobController.getAllJobs);
router.delete("/:id/deleteJob", jwtmiddleWare, jobController.deleteJob);

router.post(
  "/addApplication",
  upload.single("resume"),
  applicantController.addApplicant
);

router.get(
  "/viewApplications",
  jwtmiddleWare,
  applicantController.getAllApplications
);

router.put("/makePayment",jwtmiddleWare,bookController.makePayment)

router.get('/getPayment',jwtmiddleWare,bookController.getPaymentHistory)

module.exports = router;
