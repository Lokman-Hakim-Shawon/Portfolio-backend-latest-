const mongoose=require('mongoose')

const imageSchema=mongoose.Schema({
    image:{
        type:String,
    required:true
    },
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('image',imageSchema)