import express from 'express'
import multer from 'multer'
import { verifyAdmin } from '../verify.js'
import { createExp, deleteExp, getAllEx, getExp, updateExp } from '../controllers/exploreCont.js'

const router = express.Router()
const upload = multer({ dest: 'uploads/' });

router.post('/create-explore',upload.fields([ { name: 'image1', maxCount: 1 }, { name: 'image2', maxCount: 1 }, { name: 'image3', maxCount: 1 }, { name: 'image4', maxCount: 1 } ]),createExp)
router.delete('/:id',verifyAdmin,deleteExp)
router.put('/:id', verifyAdmin, updateExp)
router.get('/:id',getExp)
router.get('/getAllExps',getAllEx)

export default router