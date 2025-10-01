import { db } from "../connection.js";



const logModel=db.collection('logs',{ capped: true, size: 1000000 })

export default logModel