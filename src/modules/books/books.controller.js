

import { Router } from "express";
import { addBook, aggregate1, aggregate2, aggregate3, aggregate4, createIndex, deleteBooks, excludeGenre, findBook, findBooksByYear, findGenere, intYear, patchBook, skip_limit, updateBookYear } from "./services/book.service.js";

const router =Router();

router.post('/',addBook)
router.post('/index',createIndex)
router.post('/batch',patchBook)
router.patch('/:bookName',updateBookYear)
router.get('/title',findBook)
router.get('/year',findBooksByYear)
router.get('/genre',findGenere)
router.get('/skip-limit',skip_limit)
router.get('/year-integer',intYear)
router.get('/exclude-genre',excludeGenre)
router.delete('/before-year',deleteBooks)
router.get('/aggregate1',aggregate1)
router.get('/aggregate2',aggregate2)
router.get('/aggregate3',aggregate3)
router.get('/aggregate4',aggregate4)  // not working correctly

export default router