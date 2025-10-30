const router=require('express').Router()
const {getAllAdmin,getOneAdmin,createAdmin,updateAdmin,deleteAdmin}=require('../controllers/admin.controller')
router.get('/',getAllAdmin)
router.get('/:id',getOneAdmin)
router.post('/',createAdmin)
router.patch('/:id',updateAdmin)
router.delete('/:id',deleteAdmin)

module.exports=router