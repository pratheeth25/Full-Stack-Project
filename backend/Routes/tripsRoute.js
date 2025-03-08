import express from 'express'
import multer from 'multer'
import { verifyAdmin } from '../verify.js'
import { createTrip, deleteTrip, getAllTrips, getTrip, searchTrip, updateTrip } from '../controllers/tripCont.js'

const router =express.Router()
const upload = multer({ dest: 'uploads/' });

router.post('/create-trip',upload.single('image'),createTrip)
router.get('/:id',getTrip)
router.get('/',getAllTrips)
router.delete('/delTrip',verifyAdmin,deleteTrip)
router.put('/updateTrip',verifyAdmin,updateTrip)
router.get('/search/:id',searchTrip)


export default router