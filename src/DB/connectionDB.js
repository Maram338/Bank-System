import mongoose from "mongoose"
import { DB_URI_ONLINE } from "../../config/config.service.js"


const checkConnectionDB = async () => {
    await mongoose.connect(DB_URI_ONLINE, {serverSelectionTimeoutMS:5000})
    .then(() => {
        console.log("DB connected")
    }).catch(() => {
        console.log("failed to connect to DB")
    })
}

export default checkConnectionDB