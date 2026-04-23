import { accountStatusEnum } from "../../common/enum/account.enum.js"
import { transactionStatusEnum, transactionTypeEnum } from "../../common/enum/transaction.enum.js"
import { successResponse } from "../../common/utils/response.success.js"
import * as db_service from "../../DB/db.service.js"
import accountModel from "../../DB/models/account.model.js"
import transactionModel from "../../DB/models/transaction.model.js"

const activeAccount = async (userId) => {
    const account = await db_service.findOne({
        model: accountModel,
        filter: { userId }
    })
 
    if (!account) {
        throw new Error("account not found",{cause:404})
    }
    if (account.status === accountStatusEnum.frozen) {
        throw new Error("account is frozen", {cause:403})
    }
    if (account.status === accountStatusEnum.closed) {
        throw new Error("account is closed", {cause:403})
    }
 
    return account
}

export const getAllTransactions = async (req, res, next) => {
    const { type, from, to, minAmount, maxAmount, page = 1, limit = 10 } = req.query
 
    const account = await db_service.findOne({
        model: accountModel,
        filter: { userId: req.user._id }
    })
    if (!account) {
        throw new Error("account not found")
    }
 
    const filter = {
        accountId: account._id,
        ...(type && { type }),
        ...((from || to) && { createdAt: { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) } }),
        ...((minAmount || maxAmount) && { amount: { ...(minAmount && { $gte: Number(minAmount) }), ...(maxAmount && { $lte: Number(maxAmount) }) } })
    }
 
    const pageNum = parseInt(page)
    const limitNum = parseInt(limit)
    const skip = (pageNum - 1) * limitNum
 
    const [transactions, total] = await Promise.all([
        db_service.find({ model: transactionModel, filter, options: { sort: { createdAt: -1 }, skip, limit: limitNum } }),
        db_service.countDocuments({ model: transactionModel, filter })
    ])
 
    return successResponse({
        res,
        data: { transactions, pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) } }
    })
}


export const getTransaction = async (req,res,next) => {
    const {id} = req.params
    const account = await db_service.findOne({
        model: accountModel,
        filter: {userId: req.user._id}
    })

    if(!account){throw new Error ("Account not found")}
    const transaction = await db_service.findOne({
        model: transactionModel,
        filter: {_id:id, accountId: account._id}
    })
    if(!transaction){ throw new Error ("Transaction not found") }
    return successResponse({res, data:transaction})
}

export const deposit = async (req,res,next) => {
    const {amount} = req.body
    const account = await activeAccount(req.user._id)
    
    const balanceBefore = account.balance
    account.balance += Number(amount)
    await account.save()
    
    await db_service.create({
        model: transactionModel,
        data:{
            accountId: account._id,
            userId: req.user._id,
            type: transactionTypeEnum.deposit,
            amount: Number(amount),
            balanceBefore,
            balanceAfter: account.balance,
            status: transactionStatusEnum.completed
        }
    })

    return successResponse({
        res,
        status:201,
        message:"successful deposit",
        data: {newBalance: account.balance}
    })

}

export const withdraw = async (req,res,next) => {
    const { amount } = req.body
    const account = await activeAccount(req.user._id)

    if(account.balance < Number(amount)){
        throw new Error ("Insufficient balance")
    }

    const balanceBefore = account.balance
    account.balance -= Number(amount)
    await account.save()

    await db_service.create({
        model: transactionModel,
        data: {
            accountId: account._id,
            userId: req.user._id,
            type: transactionTypeEnum.withdraw,
            amount: Number(amount),
            balanceBefore,
            balanceAfter: account.balance,
            status: transactionStatusEnum.completed
        }
    })

    return successResponse ({
        res,
        status:201,
        message: "successful withdrawal",
        data: {newBalance: account.balance}
    })
}
