const router= require('express').Router()
const { getImage, createImage } = require('../controllers/image.controller')


router.get('/',getImage)
router.post('/',createImage)

module.exports=router