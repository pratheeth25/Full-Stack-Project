import Trips from "../models/Trips.js"
import cloudinary from '../utility/CloudinaryImgUpload.js'

export const createTrip= async (req,res)=>{
   console.log(req.body)
    const { name, state, city, price, days, description } = req.body;
   console.log(req.file)
   let uploadImg
   try{
    uploadImg= await cloudinary.uploader.upload(req.file.path)
} catch(err){
console.log("failed to upload image:",err);
return res.status(500).json({ success: false, message: "Failed to upload image"});
}
   if(!uploadImg){
      console.log("failed to upload image");
      return res.status(500).json({ success: false, message: "Failed to upload image"});
   }
    const newTrip = new Trips({
         name, 
         state,
          city, 
          image:uploadImg.secure_url,
       price, 
       days, 
       description
    });

   try {
      const savedTour = await newTrip.save()

      res.status(200).json({ success: true, message: 'Successfully created', data: savedTour })
   } catch (error) {
      res.status(500).json({ success: true, message: 'Failed to create. Try again!' })
   }
}

export const deleteTrip = async (req, res) => {
    const id = req.params.id
    try {
       await Trips.findByIdAndDelete(id)
 
       res.status(200).json({ success: true, message: 'Successfully deleted' })
    } catch (error) {
       res.status(500).json({ success: false, message: 'Failed to delete' })
    }
 }

 export const getTrip= async (req,res)=>{
    const id=req.params.id
    try{
       const trip= await Trips.findById(id)
        res.status(200).json({success:true,message:"success",data:trip})
    }catch(error){
        res.status(404).json({success:false,message:"failed to get the trip"})
    }
 }
 export const getAllTrips = async (req, res) => {
   console.log("trips loading")
    const page = parseInt(req.query.page)
    try {
       const trips = await Trips.find({}).skip(page * 6).limit(6)
 
       res.status(200).json({ success: true, count: trips.length, message: 'Successfully', data:trips })
    } catch (error) {
       res.status(404).json({ success: false, message: ' Trips not Found' })
    }
 }

export const updateTrip = async (req, res) => {
    const id = req.params.id
 
    try {
       const updatedTrip = await Trips.findByIdAndUpdate(id, {
          $set: req.body
       }, { new: true })
 
       res.status(200).json({ success: true, message: 'Successfully updated', data: updatedTrip })
    } catch (error) {
       res.status(500).json({ success: false, message: 'Failed to update' })
    }
 }

 export const searchTrip = async (req, res) => {

    const city = new RegExp(req.query.city, 'i')
 
    try {
       const trips = await Trips.find({ city})
 
       res.status(200).json({ success: true, message: 'Successful', data: trips})
    } catch (error) {
       res.status(404).json({ success: false, message: 'error! Not Found ' })
    }
 }