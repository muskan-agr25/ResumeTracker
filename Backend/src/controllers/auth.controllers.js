const usermodel = require ("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

/**
 * @name registerUserController
 * @description  register a new user, expect username, email and password in the request body
 * @access Public
 */


async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message:"username, email and password are required"
        })
    }

    const isUserAlreadyExist = await usermodel.findOne({
        $or: [{ username }, { email }]
    })

    if(isUserAlreadyExist){
       /**
        * isUserAlreadyExist.username == username || isUserAlreadyExist.email == email
        */
        return res.status(400).json({
            message:"User already exists with this username or email"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await usermodel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    )
    res.cookie("token", token, )

    res.status(201).json({
        message:"User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
    })
}

/**
 * @name loginUserController
 * @description  login a user, expect email and password in the request body
 * @access Public
 */

async function loginUserController(req, res) {  
    const { email, password } = req.body
    const user = await usermodel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const ispasswordvalid = await bcrypt.compare(password, user.password)

    if(!ispasswordvalid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    )
    res.cookie("token", token )

    res.status(200).json({
        message:"User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
        token
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist 
 * @access public
 
 */


async function logoutUserController(req,res){
    const token  = req.cookies.token
    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token")
    res.status(200).json({
        message:"User logged out successfully"
    })
}

// async function logoutUserController(req,res){

//     console.log("Cookies:", req.cookies);

//     const token = req.cookies.token;

//     console.log("Token:", token);

//     if(token){
//         const saved = await tokenBlacklistModel.create({token});
//         console.log("Saved:", saved);
//     }

//     res.clearCookie("token");

//     res.status(200).json({
//         message:"User logged out successfully"
//     });
// }


/**
 * @name getMeController
 * @description get the details of the logged in user details.
 * @access private
 */
async function getMeController(req,res){
    const user = await usermodel.findById(req.user.id)

    res.status(200).json({
        message:"User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = { registerUserController , loginUserController, logoutUserController,getMeController} 
    
