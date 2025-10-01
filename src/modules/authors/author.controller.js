


import { Router } from "express";
import { createAuthor } from "./services/author.service.js";

const router=Router();

router.post('/',createAuthor)

export default router;