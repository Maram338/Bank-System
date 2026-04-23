import { Router } from "express";
import * as AV from "./auth.validation.js"
import * as AS from "./auth.service.js"
import { validation } from "../../common/middleware/validation.js";
const authRouter = Router({caseSensitive:true, strict: true})



authRouter.post("/register", validation(AV.signUpSchema), AS.signUp)
authRouter.patch("/email-confirmation", validation(AV.confirmEmailSchema), AS.confirmEmail)
authRouter.post("/signIn", validation(AV.signInSchema), AS.signIn)

export default authRouter
