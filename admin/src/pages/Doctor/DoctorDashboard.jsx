import React, { useContext, useEffect } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const { dashData, getDashData, dToken, cancelAppointment,completeAppointment } =
    useContext(DoctorContext);

  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  if (!dashData) return null;

  return (
    <div className="m-5">
      {/* STATS CARDS */}
      <div className="flex flex-wrap gap-4">
        {/* Earnings */}
        <div className="flex items-center gap-3 bg-white p-5 min-w-52 rounded-lg border hover:shadow-md transition-all">
          <img className="w-14" src={assets.earning_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-700">
              {currency}
              {dashData.earnings}
            </p>
            <p className="text-gray-400 text-sm">Earnings</p>
          </div>
        </div>

        {/* Appointments */}
        <div className="flex items-center gap-3 bg-white p-5 min-w-52 rounded-lg border hover:shadow-md transition-all">
          <img className="w-14" src={assets.appointments_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-700">
              {dashData.appointments}
            </p>
            <p className="text-gray-400 text-sm">Appointments</p>
          </div>
        </div>

        {/* Patients */}
        <div className="flex items-center gap-3 bg-white p-5 min-w-52 rounded-lg border hover:shadow-md transition-all">
          <img className="w-14" src={assets.patients_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-700">
              {dashData.patients}
            </p>
            <p className="text-gray-400 text-sm">Patients</p>
          </div>
        </div>
      </div>

      {/* LATEST APPOINTMENTS */}
      <div className="bg-white mt-10 rounded-lg shadow-sm border max-w-xl">
        <div className="flex items-center gap-3 px-5 py-4 border-b bg-gray-50">
          <img src={assets.list_icon} alt="" />
          <p className="font-semibold text-gray-700">Latest Appointments</p>
        </div>

        <div>
          {dashData.latestAppointments.map((item, index) => (
            <div
              className="flex items-center px-5 py-4 gap-4 border-b hover:bg-gray-50 transition"
              key={index}
            >
              {/* Patient Image */}
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={item.userData.image}
                alt=""
              />

              {/* Patient Info */}
              <div className="flex-1 text-sm">
                <p className="font-medium text-gray-800">
                  {item.userData.name}
                </p>
                <p className="text-gray-600">
                  {slotDateFormat(item.slotDate)} — {item.slotTime}
                </p>
              </div>

              {/* Status / Cancel Button */}
            

               {item.cancelled ?
                            <p className='text-red-500 text-sm font-medium'>Cancelled</p> :
                            item.isCompleted ?
                              <p className='text-green-500 text-sm font-medium'>Completed</p>
                              :
                              <div className='flex'>
                                <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
                                <img onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="" />
                              </div>
                          }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
