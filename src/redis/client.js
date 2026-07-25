import {createClient} from "redis"
import logger from "../utils/logger.js"

export const redisConnection=createClient({url:process.env.REDIS_URL})

redisConnection.on("connect",()=>{
logger.info("connection hapned succesfully")
})

export const connectRedis=async()=>{
    try{
        await redisConnection.connect()
        logger.info("redis connected")
    }
    catch(err){
        logger.error("redis connection failed",err)
    }
}

export const disconnectRedis=async()=>{
    try{
        await redisConnection.quit()
        logger.info("redis disconnected")
    }
    catch(err){
        logger.error("redis disconnection failed",err)
    }
}