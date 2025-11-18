import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js';
import {appointmentModel} from '../models/appointmentModel.js'
import razorpay from 'razorpay'

export const registerUser = async(req,res)=>{
    try {
        const{name,email,password} = req.body;
        if(!name||!email || !password){
            return res.json({success:false,message:'Missing Details'})
        }
        if(!validator.isEmail(email)){
            return res.json({success:false,message:'Enter a valid email!'})
        }
        if(password.length<8){
              return res.json({success:false,message:'Enter a strong password!'})
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const userData = {
            name,
            email,
            password: hashedPassword
        }
        const newUser = new userModel(userData)
        const user = await newUser.save();
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.json({success:true,token,message:'User Registered Successfully!'})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})    
    }
}

export const loginUser = async(req,res)=>{
    try {
        const{email,password} = req.body
    if(!email || !password){
    return    res.json({success:false,message:'Missing Details'})
    }
   const user = await userModel.findOne({email})
   if(!user){
    return res.json({success:false,message:'Invalid Email Id'})
   }
   const isMatched = await bcrypt.compare(password,user.password);
   if(!isMatched){
     return res.json({success:false,message:'Invalid Password'})
   }
   const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
   res.json({success:true,token,message:'Logged In Successfully!'})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})  
    }
}

export const getProfile = async(req,res)=>{
    try {
        const userId = req.userId
        const userData = await userModel.findById(userId).select('-password')
        return res.json({success:true,userData})
        
    } catch (error) {
         console.log(error)
        res.json({success:false,message:error.message})
    }
}

// export const updateProfile = async(req,res)=>{
//     try {
//         const {userId,name,phone,address,dob,gender} = req.body
//         const imageFile = req.file
//         if(!name || !phone || !dob || !gender){
//             return res.json({success:false,message:'Missing Details'})
//         }
//    const updatedData=  await userModel.findByIdAndUpdate(userId,{name,phone,address:JSON.parse(address),dob,gender})
//         if(imageFile){
//             //upload img to cloudinary
//             const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
//             const imageURL = imageUpload.secure_url;
//             await userModel.findByIdAndUpdate(userId,{image:imageURL},updatedData,{new:true})
//         }
//         res.json({success:true,message:'Profile Updated'})
//     } catch (error) {
//         console.log(error)
//         res.json({success:false,message:error.message})
//     }
// }

// import mongoose from "mongoose";

// export const updateProfile = async (req, res) => {
//   try {
//     const { userId, name, phone, address, dob, gender } = req.body;
//     const imageFile = req.file;

//     // 1️⃣ Validate required fields
//     if (!name || !phone || !dob || !gender) {
//       return res.status(400).json({ success: false, message: 'Missing Details' });
//     }

//     // 2️⃣ Validate userId
//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({ success: false, message: 'Invalid User ID' });
//     }

//     // 3️⃣ Prepare update object
//     const updateData = { name, phone, dob, gender };

//     if (address) {
//       try {
//         updateData.address = JSON.parse(address); // parse address only if provided
//       } catch (err) {
//         return res.status(400).json({ success: false, message: 'Invalid address format' });
//       }
//     }

//     // 4️⃣ If image is uploaded, handle Cloudinary
//     if (imageFile) {
//       const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' });
//       updateData.image = imageUpload.secure_url;
//     }

//     // 5️⃣ Update user document in one call
//     const updatedUser = await userModel.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true });

//     if (!updatedUser) {
//       return res.status(404).json({ success: false, message: 'User not found' });
//     }

//     res.status(200).json({ success: true, message: 'Profile Updated', user: updatedUser });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };



export const updateProfile = async (req, res) => {
    try {
        const userId = req.userId
        const { name, phone, address, dob, gender } = req.body;
        
        const imageFile = req.file;

        if (!name || !phone || !dob || !gender) {
            return res.status(400).json({ success: false, message: 'Missing Details' });
        }

        let updateData = { name, phone, dob, gender };

        // Parse address safely
        if (address) {
            try {
                updateData.address = JSON.parse(address);
            } catch (err) {
                return res.status(400).json({ success: false, message: 'Invalid address format' });
            }
        }

        // Upload image if provided
        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' });
            updateData.image = imageUpload.secure_url;
        }

        // Update in one call
        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            updateData,
            { new: true } 
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Profile Updated', user: updatedUser });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};


//api to book appointment
export const bookAppointment = async(req,res)=>{
    try {
        const userId = req.userId;
        const{docId,slotDate,slotTime} = req.body;
        const docData = await doctorModel.findById(docId).select('-password')
        // if(!docData.isAvailable){
        //     return res.json({success:false,message:"Doctor not Available"})
        // }
        if(!docData.available){
            return res.json({success:false,message:"Doctor not Available"})
        }
        let slots_booked =docData.slots_booked;
        //checking for slot availability
        if(slots_booked[slotDate]){
            if(slots_booked[slotDate].includes(slotTime)){
                return res.json({success:false,message:'Slot not available'})
            }else{
                slots_booked[slotDate].push(slotTime)
            }
        }else{
            slots_booked[slotDate] = []
            slots_booked[slotDate].push(slotTime)
        }
        const userData = await userModel.findById(userId).select('-password')
        delete docData.slots_booked
        const appointmentData ={
            userId,
            docId,
            userData,
            docData,
            amount:docData.fees,
            slotDate,
            slotTime,
            date:Date.now()
        }
        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()
        //save new slots data in docData
        await doctorModel.findByIdAndUpdate(docId,{slots_booked})
        res.json({success:true,message:'Appointment Booked!'})
    } catch (error) {
          console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
}
//api to get user booked appointment
export const listAppointment = async(req,res)=>{
    try {
        const userId = req.userId;
        const appointments = await appointmentModel.find({userId})
        return res.json({success:true,appointments})
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
}
//api to cancel appointment
export const cancelAppointment = async(req,res)=>{
   try {
     const userId = req.userId;
     const {appointmentId} = req.body
     const appointmentData = await appointmentModel.findById(appointmentId)

     //verify appointment user
     if(appointmentData.userId !== userId){
        return res.json({success:false,message:'Unauthorized Action'})
     }
     await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
     // releasing Doctor slot
     const{docId,slotDate,slotTime} = appointmentData

     const doctorData = await doctorModel.findById(docId)
     let slots_booked = doctorData.slots_booked
    //  console.log(slots_booked)
     slots_booked[slotDate] = slots_booked[slotDate].filter(e=>e!==slotTime)

     await doctorModel.findByIdAndUpdate(docId,{slots_booked})

     return res.json({success:true,message:'Appointment Cancelled!'})
   } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
   }
}

//appointment payment api
const razorpayInstance =  new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
})

export const paymentRazorPay = async(req,res)=>{
    try {
        const {appointmentId} = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)
    if(!appointmentData || appointmentData.cancelled){
        return res.json({success:false,message:'Appointment Cancelled or not Found!'})
    }
    //creating options
    const options = {
        amount:appointmentData.amount*100,
        currency:process.env.CURRENCY,
        receipt:appointmentId
    }
    //creation of an order
    const order = await razorpayInstance.orders.create(options)
    res.json({success:true,order})
    } catch (error) {
         console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

//verify-payment api
export const verifyPayment = async(req,res)=>{
    try {
        const {razorpay_order_id} = req.body
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
        // console.log(orderInfo)
        if(orderInfo.status==='paid'){
            await appointmentModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
            res.json({status:true,message:'Payment Successful'})
        }else{
            res.json({status:false,message:'Payment Failed'})
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
}