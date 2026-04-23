import { createClient } from "redis"
import { REDIS_URL } from "../../../config/config.service.js";

export const client = createClient({
  url: REDIS_URL
});

export const redisConnection = async () => {
    try {
        await client.connect()
        console.log("connected to redis");
    } catch (error) {
        console.log("failed to connect to redis");
    }
}