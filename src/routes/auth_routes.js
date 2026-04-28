const { Router } = require('express')
const authController = require("../controllers/auth_controller")

const authRouter = Router()

/**
 * @description register a new user
 * @route POST /api/auth/register
 * @access public
 */

authRouter.post("/register", authController.registerUserController)

module.exports = authRouter