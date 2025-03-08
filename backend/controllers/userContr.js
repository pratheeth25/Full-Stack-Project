import Users from '../models/Users.js'

export const createUser = async (req, res) => {
    const newUser = new Users(req.body)
 
    try {
       const savedUser = await newUser.save()
 
       res.status(200).json({ success: true, message: 'Successfully created', data: savedUser })
    } catch (error) {
      console.error('Error creating user:', error);
       res.status(500).json({ success: true, message: 'Failed to create new user!' })
    }
 }

 export const updateUser = async (req, res) => {
    const id = req.body.params.id
    console.log("trying to book ",req.body.params.id,req.body.data)
    try {
       const updatedUser = await Users.findByIdAndUpdate(id, {
          $set:{trip:req.body.data}
       }, { new: true })
 
       res.status(200).json({ success: true, message: 'Successfully updated', data: updatedUser })
    } catch (error) {
       res.status(500).json({ success: false, message: 'Failed to update' })
    }
 }

 export const getUser = async(req,res)=>{
   const id=req.body.params
   console.log(req.body.params)
   if (!id) {
      return res.status(400).json({ success: false, message: 'ID is required' });
    }
   try{
      const user= await Users.findById(id)
      if (!user) {
         return res.status(404).json({ success: false, message: 'User not found' });
       }
      res.status(200).json({success:true,message:'Found user',data:user})
   } catch(error){
      res.status(500).json({success:false,message:'Failed to find user'})
   }
 }