import mongoose, { Types } from "mongoose";
import { accountStatusEnum, currencyEnum } from "../../common/enum/account.enum.js";



const accountSchema = new mongoose.Schema({
    userId: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    accountNumber: {
        type: String,
        required: true,
        unique: true
    },
    balance: {
        type:Number,
        required: true,
        default: 0
    },
    currency: {
        type: String,
        enum: Object.values(currencyEnum)
    },
    status: {
        type: String,
        enum: Object.values(accountStatusEnum),
        default: accountStatusEnum.active
    }
},{
    timestamps:true
})

const accountModel = mongoose.models.account || mongoose.model("account", accountSchema)
export default accountModel