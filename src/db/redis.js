import Redis from "ioredis"
import logger from "../utils/logger.js"


const redis=new Redis(process.env.REDIS_URL,{
    maxRetriesPerRequest:null,
    enableReadyCheck:false,
    keepAlive:30000
})

redis.on("connect",()=>{
    logger.info("Connected to Redis Cache")
})

redis.on("error",(error)=>{
    logger.error("Redis connection error",{error})
})


export default redis
