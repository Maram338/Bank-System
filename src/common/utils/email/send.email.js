import nodemailer from "nodemailer"
import { EMAIL, PASS } from "../../../../config/config.service.js";
import { block_otp_key, get, incr, max_otp_key, otp_key, setValue, ttl } from "../../../DB/redis/redis.service.js";
import { emailTemp } from "./email.template.js";
import { Hash } from "../security/hash.security.js";
import { eventEmitter } from "./email.events.js";
import { emailEnum } from "../../enum/email.enum.js";

export const sendEmail = async (
    {to, subject = "", html = "", attachments = []}
) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        tls:{
            rejectUnauthorized:false
        },
        auth:{
            user: EMAIL,
            pass: PASS
        }
    });
    const info = await transporter.sendMail({
        from:`"Bank" <${EMAIL}>`,
        to,
        subject,
        html,
        attachments
    });
    console.log("message sent:", info.messageId);
    return info.accepted.length ? true : false
}

export const generateOtp = async () => {
    return Math.floor(100000 + Math.random() * 900000)
}


export const sendEmailOtp = async ({email, subject} = {}) => { 
    const isBlocked = await ttl(block_otp_key({email}))
    if(isBlocked > 0) {
        throw new Error (`you are blocked, try again after ${isBlocked} seconds `)
    }

    const otpTtl = await ttl(otp_key({email, subject}))
    if(otpTtl > 0){
        throw new Error(`you can resend otp after ${otpTtl} seconds`)
    }

    const maxOtp = await get(max_otp_key({email}))
    if(maxOtp > 100){
        await setValue({key: block_otp_key({email}), value: 1, ttl: 60})
        throw new Error("you've exceeded the maximum number of tries, try again later")
    }
    
    const otp = await generateOtp()        
    eventEmitter.emit(emailEnum.confirmEmail, async()=>{
        await sendEmail({
        to:email,
        subject,
        html: emailTemp(otp)
    })
    await setValue({key:otp_key({email, subject}), value: Hash({plainText:`${otp}`}), ttl: 60*5})
    await incr(max_otp_key({email}))
    })
}