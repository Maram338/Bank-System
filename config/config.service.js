import dotenv from "dotenv";
import {resolve} from "node:path"

const NODE_ENV = process.env.NODE_ENV
let envPaths = {
    development: ".env.development",
    production: ".env.production"
}

dotenv.config({path:resolve(`config/${envPaths[NODE_ENV]}`)})

export const PORT = process.env.PORT
export const WHITE_LIST = process.env.WHITE_LIST?.split(",") || []
export const DB_URI_ONLINE = process.env.DB_URI_ONLINE
export const PREFIX = process.env.PREFIX
export const ACCESS_SECRET_KEY = process.env.ACCESS_SECRET_KEY
export const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET_KEY
export const REDIS_URL = process.env.REDIS_URL
export const EMAIL = process.env.EMAIL
export const PASS = process.env.PASS
export const SALT_ROUNDS = process.env.SALT_ROUNDS
