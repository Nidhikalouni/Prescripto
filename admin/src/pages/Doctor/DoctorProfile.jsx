import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'



const DoctorProfile = () => {
  const { dToken, getProfileData, profileData, setProfileData, backendURL } = useContext(DoctorContext)
  const { currency } = useContext(AppContext)


  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available

      }
      const { data } = await axios.put(`${backendURL}/api/doctor/update-profile`, updateData, { headers: { dToken } })
      if (data.success) {
        toast.success(data.message);
        setIsEdit(false)
        getProfileData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    getProfileData()
  }, [dToken])

  return profileData && (
    <div className="min-h-screen w-full px-3 py-5 sm:px-8 flex justify-center bg-gray-50">

      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-4 sm:p-10">

        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center gap-5 md:gap-10">

          <img
            src={profileData.image}
            alt="doctor"
            className="w-32 h-32 sm:w-48 sm:h-48 rounded-full object-cover shadow-md bg-primary/80"
          />

          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{profileData.name}</h1>

            <p className="text-gray-600 mt-1 text-sm sm:text-base md:text-lg">
              {profileData.degree} • {profileData.speciality}
            </p>

            <span className="mt-2 inline-block bg-blue-100 text-blue-700 px-3 py-1 md:px-4 rounded-full text-xs sm:text-sm font-medium">
              {profileData.experience} Experience
            </span>
          </div>
        </div>

        <hr className="my-6 sm:my-8" />

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">

          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">About</h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {profileData.about}
            </p>
          </div>

          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Address</h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isEdit ? (
                <input type='text' value={profileData.address.line1} onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} />
              ) : (profileData.address.line1)}
              <br />
              {isEdit ? (
                <input type='text' value={profileData.address.line2} onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} />
              ) : (profileData.address.line2)}
            </p>
          </div>

          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Consultation Fee</h2>

            <p className="text-gray-800 font-bold text-base sm:text-lg">
              {currency}
              {isEdit ? (
                <input
                  type="number"
                  value={profileData.fees}
                  onChange={(e) =>
                    setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                  }
                  className="border px-2 py-1 rounded ml-1"
                />
              ) : (
                profileData.fees
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="avail"
              checked={profileData.available}
              disabled={!isEdit}
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  available: e.target.checked,
                }))
              }
              className="w-4 h-4 disabled:opacity-50 disabled:cursor-not-allowed"
            />

            <label htmlFor="avail" className="text-gray-700 text-sm sm:text-base md:text-lg">
              Available
            </label>
          </div>

        </div>

        {/* Edit Button */}

        <div className="mt-8 flex justify-center md:justify-end">
          {isEdit ?
            <button onClick={updateProfile}
              className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 px-6 rounded-lg shadow-md text-sm sm:text-base md:text-lg">
              Save
            </button>
            :
            <button onClick={() => setIsEdit(true)}
              className="bg-blue-600 hover:bg-blue-700 transition text-white py-2 px-6 rounded-lg shadow-md text-sm sm:text-base md:text-lg">
              Edit Profile
            </button>
          }

        </div>

      </div>
    </div>
  )
}

export default DoctorProfile
