import mongoose from "mongoose";
import { roleEnum } from "../../common/enum/user.enum.js";



const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength:40
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password:{
        type: String,
        required: true,
        trim:true
    },
    role: {
        type: String,
        enum: Object.values(roleEnum),
        default: roleEnum.user
    },
    changeCredential: Date,
    confirmed: {
        type: Boolean,
        default:false

    }
},{
    timestamps:true,
    strictQuery: true
})

const userModel = mongoose.models.user || mongoose.model("user", userSchema)
export default userModel