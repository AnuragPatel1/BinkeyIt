import jwt from "jsonwebtoken"
import "dotenv/config"
const auth = async(request, response,next) => {
     try {
        const token = request.cookies?.accessToken || request?.header?.authorization?.spilt(" ")

        if(!token){
            return response.status(401).json({
                message:"Please login!!"
            })
        }

        const decode = await jwt.verify(token,process.env.SECRET_KEY_ACCESS_TOKEN)
        if(!decode){
            return response.status(401).json({
                message:"Unauthorized access",
                error:true,
                success:false
            })
        }

        request.userId = decode.id
        next();

     } catch (error) {
        response.status(500).json({
            message: error.message || error,
            error: true,
            success : false
        })
        next()
     }
}

export default auth