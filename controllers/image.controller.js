const Image= require('../models/image.model')

const getImage=async(req,res)=>{
    try {
        const image=await Image.find()
    res.status(200).json(image)
    } catch (error) {
        console.log(error)
    }
}

const createImage=async(req,res)=>{
    try {
        const createimage=new Image({
            image:req.body.image
        }) 
        await createimage.save()
    } catch (error) {
        console.log(error)
    }
}

module.exports={getImage,createImage}