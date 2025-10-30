const express=require('express')
const app = express()
const cors=require('cors')
const adminRouter=require('./routers/admin.router')
const imageRouter=require('./routers/image.route')
const skillRouter=require('./routers/skill.route')
require('./config/db')

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use('/api/datas',adminRouter)
app.use('/api/images',imageRouter)
app.use('/api/skills',skillRouter)


app.use('/',(req,res)=>{
    res.sendFile(__dirname+'/views/index.html')
})
app.use((req,res,next)=>{
    res.status(500).json({message:'route is not found'})
})
app.use((err,req,res,next)=>{
    res.status(404).json({message:'something was wrong'})
})

module.exports = app