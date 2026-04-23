import joi from "joi";
import { currencyEnum } from "../../common/enum/account.enum.js";


export const createAccountSchema = {
    body: joi.object({
        currency: joi.string().valid(...Object.values(currencyEnum)).optional()
    })
}

export const freezeAccountSchema = {
    params: joi.object({
        accountId: joi.string().required()
    })
}