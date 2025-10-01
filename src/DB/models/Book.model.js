import { db } from "../connection.js";


const bookModel = db.collection('books', { validator: { $and: [{ title: { $ne: null } }] } });

export default bookModel;
