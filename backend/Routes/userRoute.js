import express from 'express'
import { createUser, getUser, updateUser } from '../controllers/userContr.js'
import { register } from '../controllers/authentiC.js'

const router =express.Router()

router.post('/signUp',createUser)
router.post('/register',register)
router.put('/updateUser',updateUser)
router.get('/getUser',getUser)

export default router