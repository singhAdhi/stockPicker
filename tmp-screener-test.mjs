import screenerService from "./src/modules/screener/screener.service.js";
import prisma from "./src/db/prisma.js";
console.log("prisma keys", Object.keys(prisma));
console.log("stockScore type", typeof prisma.stockScore);
console.log("stockScore methods", Object.keys(prisma.stockScore || {}).slice(0,20));
console.log("screenerService", typeof screenerService.runScreener);
