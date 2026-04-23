import { Router } from "express";
import * as TV from "./transaction.validation.js"
import * as TS from "./transaction.service.js"
import { validation } from "../../common/middleware/validation.js";
import { authentication } from "../../common/middleware/authentication.js";
const transactionRouter = Router({caseSensitive:true, strict: true})


transactionRouter.get("/me", authentication, validation(TV.getAllTransactionsSchema), TS.getAllTransactions)
transactionRouter.get("/:id", authentication, validation(TV.transactionIdSchema), TS.getTransaction)
transactionRouter.post("/deposit", authentication, validation(TV.depositSchema), TS.deposit)
transactionRouter.post("/withdraw", authentication, validation(TV.withdrawSchema), TS.withdraw)




export default transactionRouter