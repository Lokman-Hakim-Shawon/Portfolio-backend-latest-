const mongoose=require('mongoose')
 const adminSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    link:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    }
 })

 module.exports=mongoose.model('data',adminSchema)