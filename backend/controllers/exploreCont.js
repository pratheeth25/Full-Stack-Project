import Explore from "../models/Explore.js";
import cloudinary from '../utility/CloudinaryImgUpload.js'

export const createExp = async (req, res) => {
  try {
    const { name, description1, description2, description3, description4, state, city, nearestAirport, nearestRailwayStation } = req.body;

    
    let uploadImg1, uploadImg2, uploadImg3, uploadImg4;

    try {
     
      if (req.files.image1) {
        uploadImg1 = await cloudinary.uploader.upload(req.files.image1[0].path);
      }
      if (req.files.image2) {
        uploadImg2 = await cloudinary.uploader.upload(req.files.image2[0].path);
      }
      if (req.files.image3) {
        uploadImg3 = await cloudinary.uploader.upload(req.files.image3[0].path);
      }
      if (req.files.image4) {
        uploadImg4 = await cloudinary.uploader.upload(req.files.image4[0].path);
      }
    } catch (err) {
      console.error("Failed to upload image:", err);
      return res.status(500).json({ success: false, message: "Failed to upload image" });
    }

    const newExplore = new Explore({
      name,
      description1,
      image1: uploadImg1 ? uploadImg1.secure_url : null,
      description2,
      details1: {
        description3,
        image2: uploadImg2 ? uploadImg2.secure_url : null
      },
      details2: {
        description4,
        image3: uploadImg3 ? uploadImg3.secure_url : null
      },
      image4: uploadImg4 ? uploadImg4.secure_url : null,
      details: {
        state,
        city,
        nearestAirport,
        nearestRailwayStation
      }
    });

    const savedExplore = await newExplore.save();

    res.status(200).json({ success: true, message: 'Successfully created', data: savedExplore });
  } catch (error) {
    console.error("Error creating explore page:", error);
    res.status(500).json({ success: false, message: 'Failed to create. Try again!', error: error.message });
  }
};


export const deleteExp = async (req, res) => {
    const id = req.params.id
    try {
       await Explore.findByIdAndDelete(id)
 
       res.status(200).json({ success: true, message: 'Successfully deleted' })
    } catch (error) {
       res.status(500).json({ success: false, message: 'Failed to delete' })
    }
 }

 export const getExp= async (req,res)=>{
    const id=req.params.id
    console.log(id)
    try{
       const exp= await Explore.findOne({name:id})
        res.status(200).json({success:true,message:"success",data:exp})
    }catch(error){
        res.status(404).json({success:false,message:"failed to get"})
    }
 }
 export const getAllEx = async (req, res) => {
    const page = parseInt(req.query.page)
    try {
       const exps = await Explore.find({}).skip(page * 6).limit(6)
 
       res.status(200).json({ success: true, count: exps.length, message: 'Successfully', data:exps })
    } catch (error) {
       res.status(404).json({ success: false, message: ' could not Find' })
    }
 }

export const updateExp = async (req, res) => {
    const id = req.params.id
 
    try {
       const updatedExp = await Explore.findByIdAndUpdate(id, {
          $set: req.body
       }, { new: true })
 
       res.status(200).json({ success: true, message: 'Successfully updated', data: updatedExp })
    } catch (error) {
       res.status(500).json({ success: false, message: 'Failed to update' })
    }
 }