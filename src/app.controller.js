import { checkConnection } from "./DB/connection.js";
import bookController from './modules/books/books.controller.js'
import logController from './modules/logs/log.controller.js'
import authorController from './modules/authors/author.controller.js'
const bootstrap = (app, express) => {

    app.use(express.json())  //convert buffer data

    // app routing
    app.get('/', (req, res) => res.send('Hello World!'))
    //app sub routing
    app.use('/books',bookController)
    app.use('/logs',logController)
    app.use('/authors',authorController)
    //DB connection
    checkConnection()
}

export default bootstrap;