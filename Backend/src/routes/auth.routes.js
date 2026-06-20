const {Router}= require('express')
const authController = require("../controllers/auth.controllers")
const authMiddleware = require("../middlewares/auth.middlewares")

const authRouter = Router()

/**
 * @routes POST /api/auth/register
 * @description  Register a new user
 * @access Public
 */

authRouter.post("/register", authController.registerUserController)



/**
 * @routes POST /api/auth/login
 * @description  Login a user with email and password
 * @access Public
 */

authRouter.post("/login",authController.loginUserController)


/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */

authRouter.get("/logout",authController.logoutUserController)


/**
 * @route GET /api/auth/get-me
 * @description get the details of the logged in user, expect token in the cookie
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

module.exports=authRouter