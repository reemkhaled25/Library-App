import authorModel from "../../../DB/models/Author.model.js";


export const createAuthor=async (req,res,next)=>{


    try {
        
        const{name , nationality}=req.body;
        const author= await authorModel.insertOne({name , nationality})
        return res.status(201).json({ message: 'Done', author })

    } catch (error) {
        return res.status(500).json({ error })
   
    }

}