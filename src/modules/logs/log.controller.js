


import { Router } from "express";
import { addNewLog } from "./services/log.service.js";

const router=Router();

router.post('/',addNewLog)

export default router