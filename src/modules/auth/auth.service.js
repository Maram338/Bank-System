import { ACCESS_SECRET_KEY, REFRESH_SECRET_KEY, SALT_ROUNDS } from "../../../config/config.service.js"
import { emailEnum } from "../../common/enum/email.enum.js"
import { sendEmailOtp } from "../../common/utils/email/send.email.js"
import { successResponse } from "../../common/utils/response.success.js"
import { Compare, Hash } from "../../common/utils/security/hash.security.js"
import { generateToken } from "../../common/utils/token.service.js"
import * as db_service from "../../DB/db.service.js"
import userModel from "../../DB/models/user.model.js"
import { deleteKey, get, otp_key } from "../../DB/redis/redis.service.js"
import {randomUUID} from "node:crypto"



export const signUp = async (req,res,next) => {
    const {fullName, email, password} = req.body
    const userExists = await db_service.findOne({
        model: userModel,
        filter: {email}
    })
    if(userExists){
        throw new Error("Email already exists")
    }

    const user = await db_service.create({
        model:userModel,
        data: {
            fullName,
            email,
            password: Hash({plainText: password, salt_rounds:SALT_ROUNDS}),
            confirmed: false
        }
    })
    sendEmailOtp({email: user.email, subject: emailEnum.confirmEmail})
    return successResponse({
        res,
        status:201,
        message:"Registered successfully",
        data:{
            user:{_id: user._id, fullName:user.fullName, email: user.email}
        }
    })
}

export const confirmEmail = async (req,res,next) => {
    const { email, code } = req.body
    const otpValue = await get(otp_key({email,subject:emailEnum.confirmEmail }))
    if(!otpValue){throw new Error("OTP expired")}
    if(!Compare({plainText:code, cipherText: otpValue})){
        throw new Error ("invalid OTP")
    }

    const user = await db_service.findOneAndUpdate({
        model: userModel,
        filter: {email, confirmed: false},
        update : {confirmed: true}
    })
    if(!user){
        throw new Error("user already confirmed")
    }

    await deleteKey(otp_key({email, subject: emailEnum.confirmEmail}))
    return successResponse({ res, message:"email confirmed successfully"})
}

export const signIn = async(req,res,next) => {
    const {email, password} = req.body
    const user = await db_service.findOne({
        model: userModel,
        filter:{email, confirmed: true}
    })
    if(!user){throw new Error("email not confirmed")}
    const match = Compare({plainText:password, cipherText: user.password})
    if(!match){throw new Error("Incorrect password")}
    const jwtid = randomUUID()

    const accessToken = generateToken({
        payload:{id: user._id, email: user.email},
        secret_key: ACCESS_SECRET_KEY,
        options:{jwtid,
            expiresIn:"20h"
        }
    })
    const refreshToken = generateToken({
        payload: { id: user._id, email: user.email },
        secret_key: REFRESH_SECRET_KEY,
        options: { jwtid, noTimestamp: true, expiresIn: "1y" }
    })

    return successResponse({res, message: "successfull signIn", data:{accessToken, refreshToken}})
}