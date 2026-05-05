import React, { useEffect, useState } from 'react';
import CustomInput from '../../Components/CommonComponents/CustomInput';
import CustomSelect from '../../Components/CommonComponents/CustomSelect';
import CustomTextarea from '../../Components/CommonComponents/CustomTextarea';
import statesData from '../../Files/states.json';
import { RefrenceList, educationLevels, indianStatesAndUTs, statusOptions } from '../../Files/dropdownOptions';
import axios from 'axios';
import { UploadFile, END_POINT, RemoveFile, UploadImages, DeleteImages, setClinicProfile } from '../../Redux/AdminReducer/action';
import CustomButton from '../../Components/CommonComponents/CustomButton';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaRegStar, FaStar } from 'react-icons/fa';
import AfterActionComponent from './actionView';
import { getDate } from 'date-fns';
import { getDateFormat } from '../../functions';
import { useDispatch, useSelector } from 'react-redux';

const createItem = async (data) => {
  try {
    const result = await axios.post(`${END_POINT}/feedback`, data);
    toast.success('Created Successfully');
    return result?.data._id;
  } catch (error) {
    toast.error(error?.response?.data || 'Something went wrong');
  }
};



  const fetchSingleItem = async (id) => {
  try {
    const result = await axios.get(`${END_POINT}/customer/${id}`);
    return result;
  } catch (error) {
    toast.error(error?.response?.data || 'Something went wrong');
    console.log(error);
  }
};



export const FeedBack = () => {


  const [submitted, setSubmitted] = useState(false);

  const {patientId} = useParams()
  // console.log(patientId)

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const [patientData, setPatientData] = useState();

    useEffect(()=>{
    const getPatient = async () => {
      try{
      const result = await fetchSingleItem(patientId)
      setPatientData (result?.data)

      } catch (error) {
        toast.error(error?.response?.data || 'Something went wrong');
        console.log(error);
      }
    }
    getPatient()
  },[])

  const [formData, setFormData] = useState({
  FirstName: "",
  LastName: "",
  mobile: "",
  subject: "",
  feedback: "",
  rating: 5,
});

useEffect(() => {
  if (patientData) {
    setFormData((prev) => ({
      ...prev,
      FirstName: patientData?.firstName || "",
      LastName: patientData?.surname || "",
      mobile: patientData?.mobile || "",
    }));
  }
}, [patientData]);



  const handleForm = () => {
      createItem(formData);
      setSubmitted(true);
      toast.success('Feedback submitted successfully'); 
  };

  const dispatch = useDispatch()

      useEffect(() => {
    dispatch(setClinicProfile());
  }, []);

  const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);

  // console.log(patientData)

  return (
    <>
            <div className="flex gap-2 pt-4 pl-4">
        <img className="w-10 h-10" src={`data:image/jpeg;base64,${clinicProfile?.imageData}`} alt="" srcset="" />

        <div className="font-bold text-2xl text-black">
          {" "}
          {(() => {
            let name = "LocalClinic";
            if (window.location.hostname === "shivenclinic.com") {
              name = "Shiven Clinic Management";
            } else {
              name = clinicProfile?.data?.ClinicName;
            }
            return name;
          })()}
        </div>
      </div>
    <div className='flex flex-1'>
    <form onSubmit={handleForm} className="mt-14 space-y-1  max-w-xl mx-auto p-4">
        {/* First & Last Name */}
        <div className='border-2 border-gray-950 p-6 rounded-md'>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">First Name</label>
            <input
              type="text"
              name="FirstName"
              value={patientData?.firstName}
              // onChange={handleChange}
              required
              className="w-full border border-gray-100 rounded-md p-2"
              placeholder="Enter your first name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Last Name</label>
            <input
              type="text"
              name="LastName"
              value={patientData?.surname}
              // onChange={handleChange}
              required
              className="w-full border border-gray-100 rounded-md p-2"
              placeholder="Enter your last name"
            />
          </div>
        </div>

        {/* Mobile */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            value={patientData?.mobile}
            // onChange={handleChange}
            required
            pattern="[0-9]{10}"
            className="w-full border border-gray-100 rounded-md p-2"
            placeholder="Enter your 10-digit mobile number"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Enter the subject of your feedback"
          />
        </div>

        {/* Feedback */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Your Feedback</label>
          <textarea
            name="feedback"
            rows={4}
            value={formData.feedback}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Share your experience"
          />
        </div>

        {/* Rating */}
        <div className='pb-2'>
          <label className="block text-gray-700 font-medium mb-1">Your Rating</label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 pt-2 text-white font-semibold py-2 rounded-md hover:bg-green-700 transition"
        >
          Submit Testimonial
        </button>

        {submitted && (
          <p className="text-green-700 font-medium mt-4 text-center">
            Thank you! Your testimonial has been submitted.
          </p>
        )}
        </div>
      </form>
      </div>
    
    </>
  );
};
