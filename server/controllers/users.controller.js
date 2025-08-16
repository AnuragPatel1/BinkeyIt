import sendEmail from "../config/sendEmail.js";
import UserModel from "../models/user.model.js";
import bcryptjs from "bcryptjs"
import verifyEmailTemplate from "../utils/verifyEmailTemplate.js";
import "dotenv/config"
import generateAccessToken from "../utils/generateAccessToken.js";
import generateRefreshToken from "../utils/generateRefreshToken.js";
import uploadImageCloudinary from "../utils/uploadImageCloudinary.js";
import generateOtp from "../utils/generateOtp.js";
import forgotPasswordTemplate from "../utils/forgotPasswordTemplate.js";
import jwt from "jsonwebtoken"

export async function registerUserController(request, response) {
    try {
        const {name,email,password} = request.body;

        if(!name || !email || !password){
            return response.status(400).json({
                message:"Provide email, name, password",
                error:true,
                success:false
            })
        }

        const user = await UserModel.findOne({email});
        if(user){
            return response.status(400).json({
                message:"User is already registered.",
                error:true,
                success:false
            })
        }

        const salt =  await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(password, salt);

        const payload = {
            name, email, password:hashPassword
        }

        const newUser = new UserModel(payload)
        const save = await newUser.save()
        const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`

        const verifyEmail = await sendEmail({
            sendTo:email,
            subject:"Verify email from blinkeyit",
            html: verifyEmailTemplate({name,url:verifyEmailUrl})
        })
        
        return response.json({
            message:"User register successfully",
            error:false,
            success:true,
            data : newUser,
        })

    } catch (error) {
        console.log("Error in the registerUserController: ", error);
        return response.status(500).json({
            message:error.message||error,
            error:true,
            success: false
        })
    }
}

export async function verifyEmailController(request, response) {
     try {
        const {code} = request.body

        const user = await UserModel.findOne({_id: code})
        
        if(user){
            return response.status(400).json({
                message:"Invalid Code",
                error:true,
                success:false,
            })
        }

        const updateUser = await UserModel.updateOne({_id: code},{
            verify_email:true
        })

        return response.json({
            message:"Verify email done",
            success:true,
            error:false
        })

     } catch (error) {
        console.log("Error in the verifyEmailController: ", error);
        return response.status(500).json({
            message:error.message || error,
            error:true,
            success:false
        })
     }
}

// login controller
export async function loginController (request, response) {
     try {
        const {email, password} = request.body
        if(!email || !password){
            return response.status(402).json({
                message:"Email and password both are required",
                success:false,
                error:true,
            })
        }

        const user = await UserModel.findOne({email});
        if(!user){
            return response.status(400).json({
                message:"User is not registered, Please register",
                error:true,
                success:false
            })
        }

        if(user.status !== "Active"){
            return response.status(400).json({
                message:`Contact to admin`,
                error:true,
                success:false,
            })
        }

        const checkPassword = await bcryptjs.compare(password,user.password)
        if(!checkPassword){
            return response.status(400).json({
                message:"Invalid username or password",
                error:true,
                success:false
            })
        }

        const accessToken = await generateAccessToken(user._id)
        const refreshToken = await generateRefreshToken(user._id)

        const cookiesOption = {
            httpOnly: true,
            secure:true,
            sameSite:"None"
        }

        response.cookie("accessToken", accessToken, cookiesOption);
        response.cookie("refreshToken", refreshToken, cookiesOption);

        return response.json({
            message:"Login Successfully",
            error:false,
            success:true,
            data:{
                accessToken,
                refreshToken
            }
        })

    } catch (error) {
        console.log("Error in the loginController : ", error);
        response.status(500).json({
            message: error.message|| error,
            success:false,
            error:true 
        })                        
     }
}

//logout controller
export async function logoutController(request, response) {
    try {
        const userId = request.userId  // comming from the middleware
        const cookiesOption = {
            httpOnly: true,
            secure:true,
            sameSite:"None"
        }
        response.clearCookie("accessToken",cookiesOption)
        response.clearCookie("refreshToken", cookiesOption)

        const removeRefreshToken = await UserModel.findByIdAndUpdate(userId,{
            refresh_token:""
        })

        return response.status(200).json({
            message:"Logout Successfully",
            error:false,
            success:true
        })

    } catch (error) {
        console.log("error in the logout controller ", error);
       return response.status(400).json({
            message : error.message || error,
            success: false,
            error: true
        })
    }
}

//upload user Avatar
export async function uploadAvatar(request, response){
    try {
        const userId = request.userId  //auth middleware
        const image = request.file     // multer middleware
        const upload = await uploadImageCloudinary(image)
        const updateUser = await UserModel.findByIdAndUpdate(
            userId,
            {avatar : upload.url}
        )

        return response.json({
            message:"upload profile",
            data: updateUser
        })
         
    } catch (error) {
        return response.status(500).json({
            message:error.message,
            error:true,
            success:false
        })
    }
}

// update user details
export async function updateUserDetails(request, response) {
   try {
    const userId = request.userId // auth middleware
    const {name, email, mobile, password} = request.body
    
    let hashPassword = ""
    if(password){
        const salt = await bcryptjs.genSalt(10)
        hashPassword = await bcryptjs.hash(password, salt)
    }

    const updateUser = await UserModel.findByIdAndUpdate(userId,{
        ...(name && {name : name}), 
        ...(email && {email : email, verify_email:false}), 
        ...(mobile && {mobile : mobile}), 
        ...(password && {password : hashPassword}), 
    },{new:true})

    return response.json({
        message:"updated user successfully",
        error:false,
        success: true,
        data : updateUser
    })

   } catch (error) {
      console.log("Error in the update user details : " , error);
      return response.status(402).json({
        message: error.message || error,
        success:false,
        error:true
      })
   }
}

// forgot password not login
export async function forgotPasswordController(request,response) {
    try {
       const {email} = request.body
       if(!email){
        return response.status(400).json({
            message:"Please enter the email",
            error:true,
            success:false
        })
       }
       const user = await UserModel.findOne({email})
       if(!user){
        return response.status(400).json({
            message: "Email is not registered",
            error:true,
            success: false
        })
       } 

       const otp = generateOtp()
       const expireTime = new Date( Date.now() + 60*60*1000) // 1hr

       const update = await UserModel.findByIdAndUpdate(user._id,{
        forgot_password_otp : otp,
        forgot_password_expiry: expireTime.toLocaleString()
       })

    //    console.log(expireTime.toLocaleString());

       await sendEmail({
        sendTo: email,
        subject :"Forgot password from BlinkyIt",
        html : forgotPasswordTemplate({
            name: user.name,
            otp : otp
        })
       })


       return response.json({
        message : "Check your email",
        error: false,
        success: true
       })

       
    } catch (error) {
        console.log("Error in the forgot password controller ", error)
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success : false
        })
    }
}

// verify forgot password otp
export async function verifyForgotPasswordOtp(request, response){
     try {
        const {email, otp} = request.body
        
        if(!email || !otp){
            return response.status(400).json({
                message:"Please provide all the required fields",
                success:false,
                error:true
            })
        }

        const user = await UserModel.findOne({email})
        if(!user){
            return response.status(400).json({
                message:"Email not available",
                error:true,
                success:false
            })
        }

        const currentTime = new Date()
        if(user.forgot_password_expiry < currentTime){
            return response.status(400).json({
                message:"Otp is expired",
                success:false,
                error:true
            })
        }

        if(otp !== user.forgot_password_otp){
            return response.status(400).json({
                message:"Invalid otp",
                success:false,
                error:true
            })
        }

        // if otp is not expired
        //if otp === user.forgot_password_otp  
        
        return response.json({
            message:"Verify otp Successfully",
            error:false,
            success:true
        })

     } catch (error) {
        console.log("Error in the verify Forgot password otp part:: ", error);
        return response.status(500).json({
            message:error.message || error,
            success:false,
            error:true
        })
     }
}

//reset the password
export async function resetPassword(request, response) {
    try {
        const {email, newPassword, confirmPassword} = request.body
        
        if(!email || !newPassword || !confirmPassword){
            return response.status(400).json({
                message:"Please provide all the fields",
                error:true,
                success:false
            })
        }   
        const user = await UserModel.findOne({email})
        if(!user){
            return response.status(400).json({
                message:"User is not reqistered",
                error:true,
                success:false
            })
        }

        if(newPassword !== confirmPassword){
            return response.status(400).json({
                message:"new Password and confirm Password should be same",
                error:true,
                success:false
            })
        }

        const salt = await bcryptjs.genSalt(10);
        const hashPassword = await bcryptjs.hash(newPassword,salt);

        const update = await UserModel.findByIdAndUpdate(user._id, {
               password : hashPassword
        })

        return response.json({
            message:"Password updated successfully.",
            error:false,
            success:true
        })

    } catch (error) {
        console.log("Error in the reset password ", error);
        return response.status(500).json({
            message:error.message || error,
            success:false,
            error:true
        })
    }
}

//refresh token controller
export async function refreshToken(request,response){
    try {
        const refreshToken = request.cookies.refreshToken || request?.header?.authorization?.split(" ")[1] /// '[Bearer token]
        if(!refreshToken){
            return response.status(401).json({
                message:"Invalid token",
                error : true,
                success:false
            })
        }

        const verifyToken = await jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET_KEY)
        if(!verifyToken){
            return response.status(401).json({
                message:"Token is expired",
                error:true,
                success:false
            })
        }

        const useId = verifyToken?._id                  

        const newAccessToken = await generateAccessToken()

        const cookiesOption = {
            httpOnly: true,
            secure:true,
            sameSite:"None"
        }

        response.cookie("accessToken",newAccessToken,cookiesOption)

        return  response.json({
            message:"New Access Token generated",
            error:false,
            success:true,
            data :{
                accessToken : newAccessToken
            }
        })

    } catch (error) {
        console.log("Error in the refresh token controller ", error)
        return response.status(500).json({
            message:error.message || error,
            error:true,
            success:false
        })
    }
}