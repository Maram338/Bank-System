import { accountStatusEnum } from "../../common/enum/account.enum.js"
import { successResponse } from "../../common/utils/response.success.js"
import * as db_service from "../../DB/db.service.js"
import accountModel from "../../DB/models/account.model.js"




const generateAccountNumber = async () => {
    let exists = true
    let accountNumber 
    while (exists){
        accountNumber =  Math.floor(1000000000 + Math.random() * 9000000000).toString()
        const found = await db_service.findOne({
            model: accountModel,
            filter: {accountNumber}
        })
        exists = !! found
    }
    return accountNumber
}

export const createAccount = async (req,res,next) => {
    const {currency} = req.body
    const accountNumber = await generateAccountNumber()
    
    const account = await db_service.create({
        model: accountModel,
        data:{
            userId: req.user._id,
            accountNumber,
            currency,
            balance: 0,
            status: accountStatusEnum.active
        }
    })
    return successResponse({res, status:201, message:"Account created successfully", data: account})
}

export const getAccount = async (req,res,next) => {
    const account = await db_service.findOne({
        model: accountModel,
        filter:{userId: req.user._id}
    })
    if(!account){
        throw new Error("Account not found", {cause:404})
    }
    return successResponse({res, data:account})
}

//admin's roles
export const freezeAccount = async (req,res,next) => {
    const { accountId } = req.params
    const account = await db_service.findOneAndUpdate({
        model: accountModel,
        filter: {_id: accountId, status: accountStatusEnum.active},
        update: {status: accountStatusEnum.frozen}
    })
    if(!account){throw new Error("account not found")}
    return successResponse({
        res,
        message: "Account frozen successfully"
    })
}

export const unfreezeAccount = async (req,res,next) => {
    const {accountId} = req.params
    const account = await db_service.findOneAndUpdate({
        model: accountModel,
        filter: {_id: accountId, status: accountStatusEnum.frozen},
        update: {status: accountStatusEnum.active}
    })
    if(!account){throw new Error("account not found")}
    return successResponse({
        res,
        message:"account unfrozen successfully"
    })
}