import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "Provide name"],
    },
    email:{
        type:String,
        required:[true, "Provide email"],
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    avatar:{
        type:String,
        default:""
    },
    mobile:{
        type:Number,
        default:null
    },
    refresh_token:{
        type:String,
        default:""
    },
    verify_email:{
        type:Boolean,
        default:false
    },
    last_login_date:{
        type:Date,
        default:Date.now
    },
    status:{
        type:String,
        enum:["Active", "InActive", "Suspended"],
        default:"Active"
    },
    address_details:
        [
           {type:mongoose.Schema.Types.ObjectId,
           required:"Address"}
         ]
    ,
    shopping_cart:[{
        type:mongoose.Schema.Types.ObjectId,
        required:"CartProduct",
    }],
    orderHistory:[{
         type:mongoose.Schema.Types.ObjectId,
        required:"Order",
    }],
    forgot_password_otp :{
        type:String,
        default:null
    },
    forgot_password_expiry:{
        type:Date,
        default:Date.now
    },
    role: {
        type: String,
        enum:["ADMIN", "USER"],
        default : "USER"
    }

},{timestamps:true})

const UserModel = mongoose.model("User", userSchema)

export default UserModel;
