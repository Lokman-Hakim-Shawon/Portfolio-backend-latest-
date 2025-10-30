const mongoose=require('mongoose')
const skillSchema=mongoose.Schema({
    skill:{
        type:String,
        required:true
    },
    data:{
        type:String,
        default:Date.now
    }
})

module.exports=mongoose.model("skill",skillSchema)