import validator  from 'validator'
import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import jwt from 'jsonwebtoken'
import { appointmentModel } from '../models/appointmentModel.js'
import userModel from '../models/userModel.js'
// Api for adding Doctor
export const addDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body
        const imageFile = req.file
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
            return res.json({ success: false, message: 'Missing Details' })
        }

        //validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: 'Please Enter a valid Email' })
        }
        //validating strong Password
        if (password.length < 8) {
            return res.json({ success: false, message: 'Please Enter a Strong Password' })
        }
        //hashing password
        const hashedPassword = await bcrypt.hash(password, 10);
        //uploas image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
        const imageUrl = imageUpload.secure_url;
        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),//to convert object in string
            date: Date.now()
        }

        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save();
        res.json({ success: true, message: 'Doctor Added!' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}
//API for admin Login
export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({ success: true, token, message: 'Logged in Successfully!' })
        } else {
            res.json({ success: false, message: 'Invalid Credentials' })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

//Api to get all doctor list for admin panel
export const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select('-password')
        // const doctors = await doctorModel.find({},{password:0})

        res.json({ success: true, doctors })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

//api to get all appointment list
export const appointmentsAdmin = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({})
        return res.json({ success: true, appointments })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}
//api for appointment cancellation
export const appointmentCancel = async(req,res)=>{
   try {
    
     const {appointmentId} = req.body
     const appointmentData = await appointmentModel.findById(appointmentId)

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

//api to get dashboard data for admin panel
export const adminDashboard = async(req,res)=>{
    try {
        const doctors = await doctorModel.find({})
        const  users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashData = {
            doctors:doctors.length,
            appointments:appointments.length,
            patients:users.length,
            latestAppointments:appointments.reverse().slice(0,5)
        }
        return res.json({success:true,dashData})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}
