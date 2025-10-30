const Skill=require('../models/skill.model')
const getAllSkill=async(req,res)=>{
    try {
        const getSkill=await Skill.find()
        res.status(200).json(getSkill)
    } catch (error) {
        console.log(error)
    }
}
const createSkill=async(req,res)=>{
    try {
        const createSkill=new Skill({
            skill:req.body.skill
        })
        await createSkill.save()
        res.status(200).json(createSkill)

    } catch (error) {
        console.log(error)
    }
}

module.exports={getAllSkill,createSkill}