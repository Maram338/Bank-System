import joi from "joi";
import { generalRules } from "../../common/utils/security/generalRules.js";


export const signUpSchema = {
    body: joi.object({
        fullName: joi.string().min(3).max(40).required(),
        email: generalRules.email.required(),
        password: generalRules.password.required(),
        cPassword: generalRules.cpassword.required()
    }).required()
}

export const signInSchema = {
    body: joi.object({
        email: generalRules.email.required(),
        password: generalRules.password.required()
    }).required()
}

export const confirmEmailSchema = {
    body:joi.object({
        email: generalRules.email.required(),
        code: joi.string().regex(/^\d{6}$/).required()
    }).required()
}