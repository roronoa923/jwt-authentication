const express = require("express")
const router = express.Router()
const {signUp,login,me} = require("../controller/user.controller.js")
const {check,current} = require("../middleware/check.middleware.js")

router.post("/signup",check,signUp)
router.post("/login",login)
router.get("/me",current,me)
module.exports = router