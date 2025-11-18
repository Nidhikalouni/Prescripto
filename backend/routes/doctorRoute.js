import express from 'express'
import { appointmentCancel, appointmentCompleted, doctorDashboard, doctorList, doctorLogin, doctorProfile, specificDoctorAppointments, updateDoctorProfile ,changeAvailability} from '../controllers/doctorController.js';
import authDoctor from '../middlewares/authDoctor.js';
const doctorRouter = express.Router();

doctorRouter.post('/login',doctorLogin);
doctorRouter.get('/list',doctorList)
doctorRouter.get('/appointments',authDoctor,specificDoctorAppointments)
doctorRouter.post('/complete-appointment',authDoctor,appointmentCompleted)
doctorRouter.post('/cancel-appointment',authDoctor,appointmentCancel)
doctorRouter.get('/dashboard',authDoctor,doctorDashboard)
doctorRouter.get('/profile',authDoctor,doctorProfile)
doctorRouter.put('/update-profile',authDoctor,updateDoctorProfile)


export default doctorRouter