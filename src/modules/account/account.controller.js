import { Router } from "express";
import * as AcV from "./account.validation.js"
import * as AcS from "./account.service.js"
import { validation } from "../../common/middleware/validation.js";
import { authentication } from "../../common/middleware/authentication.js";
import { roleEnum } from "../../common/enum/user.enum.js";
import { authorization } from "../../common/middleware/authorization.js";

const accountRouter = Router({caseSensitive:true, strict: true})

accountRouter.post("/create", authentication, validation(AcV.createAccountSchema), AcS.createAccount) 
accountRouter.get("/me", authentication, AcS.getAccount) 

//admin's roles
accountRouter.patch("/:accountId/freeze",   authentication, authorization([roleEnum.admin]), validation(AcV.freezeAccountSchema), AcS.freezeAccount)
accountRouter.patch("/:accountId/unfreeze", authentication, authorization([roleEnum.admin]), validation(AcV.freezeAccountSchema), AcS.unfreezeAccount)

export default accountRouter