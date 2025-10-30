const { getAllSkill, createSkill } = require('../controllers/skill.controller')

const router = require('express').Router()

router.get('/',getAllSkill)
router.post('/',createSkill)

module.exports=router