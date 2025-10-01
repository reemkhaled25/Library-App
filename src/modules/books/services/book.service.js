import bookModel from "../../../DB/models/Book.model.js";


export const addBook = async (req, res, next) => {

    try {

        const { title, author, year, generes } = req.body;
        const checkBook = await bookModel.findOne({ title })
        if (checkBook) {
            return res.status(409).json({ message: 'Book already exist' })
        }
        const book = await bookModel.insertOne({ title, author, year, generes })
        return res.status(201).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }


}
export const createIndex = async (req, res, next) => {

    try {

        const index = await bookModel.createIndex({ title: 1 })
        return res.status(201).json({ message: 'Done', index })

    } catch (error) {

        return res.status(500).json({ error })
    }
}

export const patchBook = async (req, res, next) => {

    try {

        const book = await bookModel.insertMany(req.body)
        return res.status(201).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}

export const updateBookYear = async (req, res, next) => {

    try {

        const { bookName } = req.params
        const book = await bookModel.updateOne({ title: bookName }, { $set: { year: 2022 } })
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}

export const findBook = async (req, res, next) => {

    try {
        const { title } = req.query

        const book = await bookModel.findOne({ title })
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}
export const findBooksByYear = async (req, res, next) => {

    try {
        const { from, to } = req.query
        console.log(req.query);
        console.log(from, to);

        const book = await bookModel.find({ year: { $gte: Number(from) } }, { year: { $lte: Number(to) } }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}


export const findGenere = async (req, res, next) => {

    try {
        const { genre } = req.query
        console.log(req.query);
        console.log(genre);

        const book = await bookModel.find({ generes: { $in: [genre] } }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}
export const skip_limit = async (req, res, next) => {

    try {

        const book = await bookModel.find().skip(2).limit(3).sort({ year: -1 }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}
export const intYear = async (req, res, next) => {

    try {

        const book = await bookModel.find({ year: { $type: 16 } }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}
export const excludeGenre = async (req, res, next) => {

    try {

        const book = await bookModel.find({ generes: { $nin: ['Horror', 'Science Fiction'] } }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })

    }
}

export const deleteBooks = async (req, res, next) => {

    try {

        const { beforeYear } = req.query;
        const book = await bookModel.deleteMany({ year: { $lt: Number(beforeYear) } })
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })
    }
}

export const aggregate1 = async (req, res, next) => {

    try {

        const book = await bookModel.aggregate([{ $match: { year: { $gt: 2000 } } }]).sort({ year: -1 }).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })
    }
}
export const aggregate2 = async (req, res, next) => {

    try {

        const book = await bookModel.aggregate([{ $match: { year: { $gt: 2000 } } }, { $project: { _id: 0, title: 1, author: 1, year: 1 } }]).toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })
    }
}
export const aggregate3 = async (req, res, next) => {

    try {

        const book = await bookModel
            .aggregate([{ $unwind: '$generes' }, { $project: { title: 1, _id: 0, generes: 1 } }])
            .toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })
    }
}
export const aggregate4 = async (req, res, next) => {

    try {

        const book = await bookModel
            .aggregate([
                {
                    $lookup: {
                        from: 'logs',
                        localField: '_id',
                        foreignField: 'book_id',
                        as: "bookDetails"
                    }
                }
            ])
            .toArray()
        return res.status(200).json({ message: 'Done', book })

    } catch (error) {

        return res.status(500).json({ error })
    }
}
