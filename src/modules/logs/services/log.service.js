import logModel from "../../../DB/models/Log.model.js";



export const addNewLog = async (req, res, next) => {

    try {

        const { book_id, action } = req.body;
        const log = await logModel.insertOne({ book_id, action })
        return res.status(201).json({message:'Done',log})
        
    } catch (error) {

        return res.status(500).json({error})

    }



}