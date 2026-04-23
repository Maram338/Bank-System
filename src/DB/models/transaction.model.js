import mongoose, { Types } from "mongoose";
import { transactionStatusEnum, transactionTypeEnum } from "../../common/enum/transaction.enum.js";



const transactionSchema = new mongoose.Schema({
    userId:{
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    accountId: {
        type: Types.ObjectId,
        ref: "account",
        required: true
    },
    type:{
        type:String,
        enum: Object.values(transactionTypeEnum),
        required:true
    },
    amount: {
        type: Number,
        required: true,
    },
    balanceBefore: {
        type: Number,
        required: true
    },
    balanceAfter: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: Object.values(transactionStatusEnum),
        default: transactionStatusEnum.completed
    }
},{
    timestamps:true
})

const transactionModel = mongoose.models.transaction || mongoose.model("transaction", transactionSchema)
export default transactionModel
