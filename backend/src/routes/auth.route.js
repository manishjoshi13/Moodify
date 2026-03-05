let express=require('express')
let authController=require('../controllers/auth.controller.js')
const authenticate = require('../middleware/authenticate.js')

let router=express.Router()

// @route - /api/auth/register
router.post('/register',authController.registerController)

// @route - /api/auth/login
router.post('/login',authController.loginController)

// @route - /api/auth/logout
router.post('/logout',authController.logoutController)

// @route - /api/auth/getMe
router.get('/get-me',authenticate,authController.getMeController)

module.exports=router