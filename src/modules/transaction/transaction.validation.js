import joi from "joi"
import { generalRules } from "../../common/utils/security/generalRules.js"
import { transactionTypeEnum } from "../../common/enum/transaction.enum.js"



export const depositSchema = {
    body: joi.object({
        amount: generalRules.amount,
    }).required()
}
 
export const withdrawSchema = {
    body: joi.object({
        amount: generalRules.amount,
        description: joi.string().optional()
    }).required()
}

export const transactionIdSchema = {
    params: joi.object({
        id: generalRules.id.required()
    }).required()
}

export const getAllTransactionsSchema = {
    query: joi.object({
        type: joi.string().valid(...Object.values(transactionTypeEnum)).optional(),
        from: joi.date().optional(),
        to: joi.date().optional(),
        minAmount: joi.number().positive().optional(),
        maxAmount: joi.number().positive().optional(),
        page: joi.number().integer().min(1).default(1),
        limit: joi.number().integer().min(1).max(100).default(10)
    })
}

