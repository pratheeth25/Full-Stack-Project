
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Users from '../models/Users.js'

export const login = async (req, res) => {
    try {
       const email = req.body.email
       const user = await Users.findOne({ email })

       if (!user) { 
          return res.status(404).json({ success: false, message: 'User not found, please register' })
       }
 
       const checkPassw = await bcrypt.compare(req.body.password, user.password)
 
       if (!checkPassw) {
          return res.status(401).json({ susccess: false, message: "Incorrect email or password, enter correct credentials." })
       }
 
       const { password, role, ...rest } = user._doc
 
       const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT, { expiresIn:"2d" })
 
       res.cookie('accessToken', token, {
          httpOnly: true,
          expires: token.expiresIn
       }).status(200).json({token, data:{...rest}, role})
    } catch (error) {
       res.status(500).json({ susccess: false, message: "Failed to login" })
    }
 }

export const register= async (req,res)=>{
   console.log(req.body)
    try{
        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(req.body.password, salt)
  
        const newUser = new Users({
           userName: req.body.userName,
           email: req.body.email,
           password: hash,
           role:req.body.role,
         //   profilePic: req.body.profilePic
        })
  
        await newUser.save()
        res.status(200).json({ success: true, message: "User successfully created!" })
    }
    catch(error){
      console.error("error creating user",error)
        res.status(500).json({success:false,message:"failed to create user"})
    }
    
}

