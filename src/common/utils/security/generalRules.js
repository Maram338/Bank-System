import joi from "joi"
import { Types } from "mongoose"

export const generalRules = {
    email: joi.string().email({tlds:{allow:true}, minDomainSegments:2, maxDomainSegments:3}),
    password :joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,12}$/),
    cpassword: joi.string().valid(joi.ref("password")),
    id: joi.string().custom((value,helper)=>{
        const isValid = Types.ObjectId.isValid(value)
        return isValid ? value : helper.message("invalid id")
    }),
    amount: joi.number().positive().greater(0).required()
}