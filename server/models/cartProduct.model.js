import mongoose from "mongoose";

const cardProductSchema = new mongoose.Schema(
    {
        productId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Product"
        },
        quantity:{
            type:Number,
            min:[0, "The quantity can not be negative"],
        },
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    }
    ,{timestamps:true})

    const CardProductModel = mongoose.model("CardProduct",cardProductSchema);

    export default CardProductModel;