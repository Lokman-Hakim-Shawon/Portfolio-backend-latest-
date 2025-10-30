const data=require('../models/admin.model')
// const mongoose=require('mongoose')

const getAllAdmin=async(req,res)=>{
    try {
        const adminData=await data.find()
        res.status(200).json(adminData)
    } catch (error) {
        res.status(500).json((error.mesaage))
    }
}
const getOneAdmin=(req,res)=>{
    res.status(200).json({message:'get one admin'})
}
const createAdmin=async(req,res)=>{
    try {
        const newAdmin = new data({
            title:req.body.title,
            link:req.body.link,
            desc: req.body.desc,
            image: req.body.image
        });
        await newAdmin.save();
        res.status(200).json(newAdmin)
    } catch (error) {
        console.log(error)
    }
}
const updateAdmin=async(req,res)=>{
    try {
        const updateAdmin= await data.findOne({_id:req.params.id})
        updateAdmin.title=req.body.title,
        updateAdmin.desc=req.body.desc,
        updateAdmin.image=req.body.image
        await updateAdmin.save()
        res.status(200).json(updateAdmin)
    } catch (error) {
        console.log(error)
    }
}
const deleteAdmin=async(req,res)=>{
    try {
        const deleteAdmin=await data.deleteOne({_id:req.params.id})
        res.status(200).json(deleteAdmin)
    } catch (error) {
        console.log(error)
    }
}

module.exports={getAllAdmin, getOneAdmin,createAdmin,updateAdmin,deleteAdmin}