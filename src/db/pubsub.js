import Redis from 'ioredis'
import { error } from 'winston'


const publisher=new Redis({
    host:"localhost",
    port:6379,
    maxRetriesPerRequest:null,
    enableReadyCheck:false,
    keepAlive:30000
})

const subscriber=new Redis({
    host:"localhost",
    port:6379,
    maxRetriesPerRequest:null,
    enableReadyCheck:false,
    keepAlive:30000
})
// Better pattern:
export const CHANNELS = {
  SCREENER_COMPLETED: 'screener:completed',
  PRICE_ALERT: 'price:alert',
  SCORE_UPDATED: 'score:updated'
}

publisher.on("connect",()=>{
    logger.info("publisher connected")
})

subscriber.on("connect",()=>{
    logger.info("subscriber connected")
})

publisher.on("error",(error)=>{
    logger.error("publisher error",error)
})

subscriber.on("error",(error)=>{
    logger.error("subscriber error",error)
})


