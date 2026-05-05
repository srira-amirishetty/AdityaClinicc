import { useEffect, useRef, useState } from 'react';
import CustomBreadcrumbs from '../../Components/CommonComponents/CustomBreadcrumbs';
import CustomTextarea from '../../Components/CommonComponents/CustomTextarea';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import { UploadFile, addNewPrescription, getAllPatientPrescription, getSinglePatient, END_POINT, RemoveFile, getSinglePatientFetch, UploadImages, DeleteImages, getJwtToken, setClinicProfile } from '../../Redux/AdminReducer/action';
import CustomSpinner from '../../Components/CommonComponents/CustomSpinner';
import PaginationButtons from '../../Components/CommonComponents/PaginationButtons';
import { useFetcher, useNavigate, useParams } from 'react-router-dom';
import { FileUploadModal, ImageShowModal, ImageUploadModal } from '../../Components/CommonComponents/PrescriptionUploadModal';
import CustomSelect, { CustomSelectForPrescrption } from '../../Components/CommonComponents/CustomSelect';
import CustomInput from '../../Components/CommonComponents/CustomInput';
import format from 'date-fns/format';
import { FaRegStar, FaStar } from 'react-icons/fa';
import { statusOptions } from '../../Files/dropdownOptions';
import axios from 'axios';
import { getDateFormat } from '../../functions';
import { getAllMedicines, getMedicinePotency } from '../../Redux/Store/API/Medicines';
import { postCustomFieldtoPatients } from '../../Redux/Store/API/Patients'
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import html2pdf from "html2pdf.js";
import { getAllDropDowns } from '../../Redux/Store/API/DropDownApi';
import CreatableSelect from "react-select/creatable";
import { BaseUrl } from '../DropDown';

const deletePrescription = async (data) => {
  try {
    const result = await axios.delete(`${END_POINT}/prescription/delete/${data}`, {
      headers: {
        Authorization: getJwtToken(),
      },
    });
    toast.dismiss();
    toast.success('record deleted Successfully');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  } catch (error) {
    toast.error(error?.response?.data || 'Something went wrong');
    toast.dismiss();
    toast.error('could not delete');
  }
};

const initialFormData = {
  Date: '',
  Symptoms: '',
  MedicinePrescription: { 0: { name: '', duration: '2 weeks' } },
  SupplimentoryMedicine: { 0: { name: '', duration: '', fees: '' } },
  ReportsPrescription: '',
  Suggestions: '',
  ProbableTreatment: '',
  Other: '',
  doctorId: '',
  PreviousReportNotes: '',
  PreviousTreatmentNotes: '',
  PreviousPicturesNotes: '',
  PaymentDetails: {},
  PaymentMode: 'UPI',
  ReceivedBy: '',
  total: '',
  paid: '',
  CaseRating: '',
  CaseMark: '',
  ReviewMark: '',
  Patient_Type: '',
  remaining: '',
  others_1_label: '',
  others_2_label: '',
  others_3_label: '',
  consultation_charges: '',
  followup_medicine_charges: '',
  supplementary_charges: '',
  previous_balance_deposits: '',
};

const AddPrescription = () => {

  const [visibleDate, setVisibleDate] = useState(getDateFormat(new Date()));
  const [formData, setFormData] = useState(null);
  const updateFormRef = useRef([]);
  let { patientId } = useParams();
  const { userLogindata } = useSelector((state) => state.AuthReducer);

  const [formError, setFormError] = useState({ ...initialFormData, ReceivedBy: userLogindata?.data?.name });
  const formDataRef = useRef([{ ...formData }]);
  const [paginate, setpaginate] = useState({ page: 1, pageSize: 10 });
  let { singlePatientData, updatePrescriptionProcessing, updatePrescriptionSuccess, updatePrescriptionFail, updatePrescriptionMessage, getAllPrescriptionData } = useSelector((state) => state.AdminReducer);
  const scrollContainerRef = useRef(null);
  const [patientUpdate, setPatientUpdate] = useState(null);
  const patientUpdateRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

        useEffect(() => {
    dispatch(setClinicProfile());
  }, []);

  const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);

        // console.log("Prescription data", updateFormRef.current);
        // console.log("Patient update data", patientUpdateRef.current);

  const updatePatient = async () => {
    try {
      const result = await axios.put(`${END_POINT}/customer/updateProfile/${patientId}`, patientUpdateRef.current, {
        headers: {
          Authorization: getJwtToken(),
        },
      });
      toast.success('Saved!!');

      // successfully added
    } catch (error) {
      toast.error(error?.response?.data || 'Something went wrong');
      // fail to add Patient
      toast.error('Failed to update');
    }
  };

  const handleCtrlS = (event) => {
    if (event.ctrlKey && event.key === 's') {
      event.preventDefault();
      if (updateFormRef.current?.length > 0 || patientUpdateRef.current !== null) {
        console.log("Prescription data", updateFormRef.current);
        console.log("Patient update data", patientUpdateRef.current);
        updateFormRef.current?.length > 0 && dispatch(addNewPrescription(updateFormRef.current));
        patientUpdateRef.current !== null && updatePatient();
      } else if (updateFormRef.current?.length <= 0 && patientUpdateRef.current == null) {
        toast.error('No changes to save', { position: toast.POSITION.TOP_RIGHT });
      }
    }
  };

    const handleCtrlSS = () => {
      // event.preventDefault();
              updateFormRef.current?.length > 0 && dispatch(addNewPrescription(updateFormRef.current));
              toast.success('Prescription Created');
      // if (updateFormRef.current?.length > 0 || patientUpdateRef.current !== null) {
      //   console.log("Prescription data", updateFormRef.current);
      //   console.log("Patient update data", patientUpdateRef.current);
      //   patientUpdateRef.current !== null && updatePatient();
      // } else if (updateFormRef.current?.length <= 0 && patientUpdateRef.current == null) {
      //   toast.error('No changes to save', { position: toast.POSITION.TOP_RIGHT });
      // }
    
  };

      const handleCtrlSSS = () => {
              updateFormRef.current?.length > 0 && dispatch(addNewPrescription(updateFormRef.current));
              toast.success('Prescription Saved');
    
  };

  useEffect(() => {
    return () => {
      setFormData(null);
      dispatch({ type: 'GET_ALL_PATIENT_PRESCRIPTION_DATA', payload: null });
      dispatch({ type: 'GET_SINGLE_PATIENT_SUCCESS', payload: null });
    };
  }, []);

  useEffect(() => {
    dispatch(getAllMedicines())
  }, [dispatch]);

  const [customData, setCustomData] = useState(null);
  const [primary,setPrimary] = useState("")
  const [secondary, setSecondary] = useState("")
  const [tertiary, setTertiary] = useState("")
  const [treatment,setTreatment] = useState("")

    useEffect(() => {
    const fetchData = async () => {
      if (singlePatientData) {
        // simulate async (in case custom is processed/fetched)
        const custom = await Promise.resolve(singlePatientData.custom);
        const primary = await Promise.resolve(singlePatientData.diagnosis?.primary);
        const secondary = await Promise.resolve(singlePatientData.diagnosis?.secondary);
        const tertiary = await Promise.resolve(singlePatientData.diagnosis?.tertiary);
        const treatment = await Promise.resolve(singlePatientData?.status_by_treatment)
        setCustomData(custom);
        setPrimary(primary);
        setSecondary(secondary);
        setTertiary(tertiary);
        setTreatment(treatment)
      }
    };

    fetchData();
  }, [singlePatientData]);

  const handleCustomFieldPost = () => {
    dispatch(postCustomFieldtoPatients({ patientId, fieldName: 'custom', fieldValue: customData, primary, secondary, tertiary,treatment }))
    toast.success('Saved!!');
    // window.location.reload()
  };

  useEffect(() => {
    let query = { patient: patientId, doctor: userLogindata?.data?._id, ...paginate };
    dispatch(getAllPatientPrescription(query));
  }, [visibleDate, userLogindata, paginate]);

  useEffect(() => {
    if (getAllPrescriptionData?.length > 0) {
      setFormData(getAllPrescriptionData);
    }
  }, [getAllPrescriptionData]);

  useEffect(() => {
    dispatch(getSinglePatientFetch(patientId));
    document.addEventListener('keydown', handleCtrlS);
    return () => {
      document.removeEventListener('keydown', handleCtrlS);
    };
  }, []);

  useEffect(() => {
    const { CaseRating, CaseMark, ReviewMark } = singlePatientData || {};
    setPatientUpdate({ CaseRating: CaseRating, CaseMark: CaseMark, ReviewMark: ReviewMark });
  }, [singlePatientData]);

  useEffect(() => {
    formDataRef.current[0] = formData;
  }, [formData]);

  const handleTableChange = (e, ivalue, duration = null) => {
    const { id: ukey, name } = e.target || {};

    const updatedForm = updateFormRef.current;
    const itemId = formData.find((item) => item.Date === e.target.id);

    setFormData((prev) => prev?.map((item) => (item?.Date === e.target.id ? { ...item, [name]: ivalue } : item)));

    if (itemId?._id) {
      console.log('Update');
      let updatedFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, [name]: ivalue, _id: itemId?._id, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
      updatedFormCopy = updatedForm.map((item) => item.Date === ukey && { ...item, [name]: ivalue, _id: itemId?._id });
      updateFormRef.current = updatedFormCopy;
    } else {
      let NewFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, [name]: ivalue, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
      NewFormCopy = updatedForm.map((item) => item.Date === ukey && { ...item, [name]: ivalue });
      updateFormRef.current = NewFormCopy;
    }
  };


  const handelInputChange = (event) => {
    const { name, value, id: ukey } = event?.target;

    setFormData((prev) => prev?.map((item) => (item?.Date === ukey ? { ...item, [name]: value } : item)));

    const updatedForm = updateFormRef.current;
    const itemId = formData.find((item) => item.Date === ukey);

    if (itemId?._id) {
      let updatedFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, [name]: value, _id: itemId?._id, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
      updatedFormCopy = updatedForm.map((item) => (item.Date === ukey ? { ...item, [name]: value, _id: itemId?._id } : { Date: itemId?.Date, [name]: value, _id: itemId?._id }));
      updateFormRef.current = updatedFormCopy;
    } else {
      let NewFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, [name]: value, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
      NewFormCopy = updatedForm.map((item) => item.Date === ukey && { ...item, [name]: value });
      updateFormRef.current = NewFormCopy;
    }
  };

//   const handelPriceTable = (event) => {
//     let { name, value, id: ukey } = event.target;
//     console.log(name,value)

//     // Update the updateForm state
//     let updatedForm = updateFormRef.current;
//     const itemId = formData.find((item) => item.Date === ukey);

//     // Update the formData state
//     setFormData((prev) => prev?.map((item) => (item?.Date === ukey ? { ...item, PaymentDetails: { ...item?.PaymentDetails, [name]: value } } : item)));

//     if (itemId?._id) {
//       let updatedFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, PaymentDetails: { ...itemId?.PaymentDetails, [name]: value }, _id: itemId?._id, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
//       updatedFormCopy = updatedForm.map((item) => item.Date === ukey && { ...item, PaymentDetails: { ...itemId?.PaymentDetails, [name]: value }, _id: itemId?._id });
//       updateFormRef.current = updatedFormCopy;
//     } else {
//       let NewFormCopy = updatedForm?.length == 0 && updatedForm.push({ Date: itemId?.Date, PaymentDetails: { [name]: value }, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id });
//       NewFormCopy = updatedForm.map((item) => item.Date === ukey && { ...item, PaymentDetails: { [name]: value } });
//       updateFormRef.current = NewFormCopy;
//     }

// const totalRef = updateFormRef.current.find((item) => item.Date === ukey);

// // Separate total and paid
// let total = 0;
// let paid = 0;

// Object.entries(totalRef?.PaymentDetails || {}).forEach(([key, val]) => {
//   let num = Number(val) || 0;
//   if (key === "paid") {
//     paid = num;
//   } else {
//     total += num;
//   }
// });

// // Remaining is total - paid
// let remaining = total - paid;

// // Update formData
// setFormData((prev) =>
//   prev?.map((item) =>
//     item?.Date === ukey
//       ? { ...item, total, paid, remaining }
//       : item
//   )
// );

// updatedForm = updatedForm.map((item) =>
//   item.Date === ukey ? { ...item, total, paid, remaining } : item
// );

// updateFormRef.current = updatedForm; 

// console.log("Updated PaymentDetails", updatedForm);

//   };

const calculateTotals = (paymentDetails = {}) => {
  let total = 0;
  let paid = 0;

  Object.entries(paymentDetails).forEach(([key, val]) => {
    const num = Number(val) || 0;
    if (key === "paid") {
      paid = num;
    } else {
      total += num;
    }
  });

  const remaining = total - paid;
  return { total, paid, remaining };
};

const handelPriceTable = (event) => {
  let { name, value, id: ukey } = event.target;
  console.log(name, value);

  let updatedForm = updateFormRef.current;
  const itemId = formData.find((item) => item.Date === ukey);

  // Update the formData state
  setFormData((prev) =>
    prev?.map((item) =>
      item?.Date === ukey
        ? { ...item, PaymentDetails: { ...item?.PaymentDetails, [name]: value } }
        : item
    )
  );

  // Update the updateFormRef
  if (itemId?._id) {
    // Existing record
    const existingIndex = updatedForm.findIndex((item) => item.Date === ukey);
    if (existingIndex !== -1) {
      updatedForm[existingIndex] = {
        ...updatedForm[existingIndex],
        PaymentDetails: { ...updatedForm[existingIndex].PaymentDetails, [name]: value },
      };
    } else {
      updatedForm.push({
        Date: itemId.Date,
        PaymentDetails: { ...itemId.PaymentDetails, [name]: value },
        _id: itemId._id,
        customerId: singlePatientData?._id,
        paitendId: singlePatientData?.customerId,
        doctorId: userLogindata?.data?._id,
      });
    }
  } else {
    // New record
    const existingIndex = updatedForm.findIndex((item) => item.Date === ukey);
    if (existingIndex !== -1) {
      updatedForm[existingIndex] = {
        ...updatedForm[existingIndex],
        PaymentDetails: { ...updatedForm[existingIndex].PaymentDetails, [name]: value },
      };
    } else {
      updatedForm.push({
        Date: itemId.Date,
        PaymentDetails: { [name]: value },
        customerId: singlePatientData?._id,
        paitendId: singlePatientData?.customerId,
        doctorId: userLogindata?.data?._id,
      });
    }
  }

  // Calculate total, paid, remaining
  const totalRef = updatedForm.find((item) => item.Date === ukey);
  const {total, paid, remaining} = calculateTotals(totalRef?.PaymentDetails);

  // Update formData totals
  setFormData((prev) =>
    prev?.map((item) =>
      item?.Date === ukey
        ? { ...item, total, paid, remaining }
        : item
    )
  );

  // Update updatedForm with totals
  updatedForm = updatedForm.map((item) =>
    item.Date === ukey ? { ...item, total, paid, remaining } : item
  );

  updateFormRef.current = updatedForm;

  console.log("Updated PaymentDetails", updatedForm);
};

useEffect(() => {
  if (formData?.length) {
    // Only recalc if totals are missing or wrong
    const updated = formData.map((item) => {
      const { total, paid, remaining } = calculateTotals(item.PaymentDetails);

      // ✅ Prevent infinite re-render by only updating if values differ
      if (
        item.total !== total ||
        item.paid !== paid ||
        item.remaining !== remaining
      ) {
        return { ...item, total, paid, remaining };
      }
      return item; // unchanged
    });

    // Only update state if something actually changed
    const isChanged = updated.some(
      (item, idx) =>
        item.total !== formData[idx].total ||
        item.paid !== formData[idx].paid ||
        item.remaining !== formData[idx].remaining
    );

    if (isChanged) {
      setFormData(updated);
      updateFormRef.current = updated;
    }
  }
}, [formData]); // safe now



  useEffect(() => {
    if (updatePrescriptionSuccess && !updatePrescriptionProcessing) {
      toast.success(updatePrescriptionMessage, { position: toast.POSITION.TOP_RIGHT });

      //  reset states
      // window.location.reload();
      setFormError([initialFormData]);
    }
    if (updatePrescriptionFail && !updatePrescriptionProcessing) {
      toast.error(updatePrescriptionMessage, { position: toast.POSITION.TOP_RIGHT });
    }
  }, [updatePrescriptionProcessing]);

const downloadPDF = () => {
  const input = scrollContainerRef.current;

  // Expand scroll container so all content is visible
  const originalOverflow = input.style.overflow;
  input.style.overflow = "visible";
  input.style.height = "auto";

  html2canvas(input, { scale: 2 }).then((canvas) => {
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Use only 75% of A4 page height
    const usablePageHeight = pageHeight * 0.755;

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Convert usable PDF height → pixels in the original canvas
    const sliceHeightPx = (canvas.width * usablePageHeight) / pageWidth;

    let remainingHeight = canvas.height;
    let sourceY = 0;

    // Temporary canvas for slicing
    const onePageCanvas = document.createElement("canvas");
    const ctx = onePageCanvas.getContext("2d");

    while (remainingHeight > 0) {
      onePageCanvas.width = canvas.width;
      onePageCanvas.height = Math.min(sliceHeightPx, remainingHeight);

      // Draw slice from big canvas
      ctx.clearRect(0, 0, onePageCanvas.width, onePageCanvas.height);
      ctx.drawImage(
        canvas,
        0, sourceY, // source x, y
        canvas.width, onePageCanvas.height, // source width/height
        0, 0,
        onePageCanvas.width, onePageCanvas.height // destination
      );

      const imgData = onePageCanvas.toDataURL("image/png");
      const sliceHeightMm = (onePageCanvas.height * pageWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, sliceHeightMm);

      remainingHeight -= onePageCanvas.height;
      sourceY += onePageCanvas.height;

      if (remainingHeight > 0) {
        pdf.addPage();
      }
    }

    pdf.save("prescription.pdf");

    // Restore styles
    input.style.overflow = originalOverflow;
    input.style.height = "";
  });
};

const [dropdownData,setDropdownData] = useState([])

  useEffect(() => {
    dispatch(getAllDropDowns())
  }, []);

      const fetchMainServices = async () => {
          try {
              const res = await axios.get(`${BaseUrl}subAilments/main-services`);
              // if(selectedValues?.main_service){
              //   let selecteddata = res?.data?.data?.filter(d=>d?.main_service===selectedValues?.main_service)?.[0]
              //   setSelectedValues(selecteddata)
              // }
              setDropdownData(res.data.data);
          } catch (error) {
              console.error('Error fetching main services:', error);
          }
      };
  
          useEffect(() => {
          fetchMainServices();
      }, []);

      const mainCategories = dropdownData.map(item => item.main_service);
      // console.log(mainCategories)


  const {primary_diagnosis,secondary_diagnosis,tertiary_diagnosis , primary_sub_diagnosis,secondary_sub_diagnosis,tertiary_sub_diagnosis,status_by_treatment} = useSelector((state) => state?.dropDown?.getallDropDowns?.[0] || {})

  return (
    <div className=" rounded-md bg-gray-100 h-fit lg:px-6 w-full px-5 p-3 bg-white">
      
      <div className="flex gap-2 pb-4">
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


      <div className="headingTitle flex justify-between">
      <div className="space-x-2">
        <button
        onClick={(e) => {
          navigate(-1);
        }}
        className="bg-blue-800 rounded-lg font-semibold text-white p-2 px-5"
      >
        Back
        </button>

        <button
          onClick={() => {
            dispatch(getSinglePatient(singlePatientData));
            navigate(`/Patients/${singlePatientData?._id}`);
          }}
          className='align-middle'
        >
          <h3 className="font-bold text-sm">
            {singlePatientData?.firstName.charAt(0).toUpperCase() + singlePatientData?.firstName.slice(1)} {singlePatientData?.surname.charAt(0).toUpperCase() + singlePatientData?.surname.slice(1)}  
          </h3>
          <h3 className="font-bold text-sm">
            {singlePatientData?.customerId}
          </h3>
        </button>
      </div>

                  <div className='text-black grid grid-cols-3 space-y-2 mx-auto max-w-[800px] '>
                    <h3  className='flex space-x-2'><strong>Patient Type</strong>:  {singlePatientData?.Patient_Type}</h3>
                    <h3  className='flex space-x-2'><strong>Location</strong>:  {singlePatientData?.location}</h3>
                    <h3  className='flex space-x-2'><strong>Profession</strong>:  {singlePatientData?.profession}</h3>
                    <h3  className='flex space-x-2'><strong>Status By Appointment</strong>:  {singlePatientData?.status_of_appointment}</h3>
                    {/* <h3  className='flex space-x-2'><strong>Status By Treatment</strong>:  {singlePatientData?.status_by_treatment}</h3> */}
                    {/* <h3><strong>Custom</strong>:{singlePatientData?.custom}</h3> */}

                   <div className='flex items-center  space-x-2 '><strong className=''>Status By Treatment</strong>: 
                    <div className='max-w-40'>
                      <CustomSelectForPrescrption
                        options={status_by_treatment}
                        onChange={(e) => {
                          setTreatment(e.target.value);
                        }}
                        value={treatment}
                        placeholder={"Choose Status"}
                      />
                    </div>
                    </div>

                    <div className='flex items-center gap-2'>
                      <label className='flex space-x-2'>
                          <strong>Custom:</strong>
                          <input
                          className='w-28  rounded-md '
                            type="text"
                            value={customData}
                            onChange={(e) => setCustomData(e.target.value)}
                          />
                        </label>
                    </div>

                    <div className='flex items-center  space-x-2 '><strong className=''>Primary</strong>: 
                    <div className='max-w-40'>
                      <CustomSelectForPrescrption
                        disabled={''}
                        // label="Primary"
                        options={mainCategories}
                        onChange={(e) => {
                          setPrimary(e.target.value);
                        }}
                        value={primary}
                        placeholder={"Choose Primary"}
                      />
                    </div>
                    </div>
                    <div className='flex items-center  space-x-2'><strong>Secondary</strong>:  
                    <div className='max-w-40'>
                      <CustomSelectForPrescrption
                        options={mainCategories}
                        onChange={(e) => {
                          setSecondary(e.target.value );
                        }}
                        value={secondary || ""}
                        placeholder={`Choose Secondary`}
                      />
                    </div>
                    </div>
                    <div className='flex items-center space-x-2 '><strong>Tertiary</strong>:  
                    <div className=''>
                      <CustomSelectForPrescrption
                        className=""
                        options={mainCategories}
                        onChange={(e) => {
                          setTertiary(e.target.value);
                        }}
                        value={tertiary}
                        placeholder={`Choose Tertiary`}
                      />
                    </div>
                    </div>
                  </div>
                  
        <div className='space-y-2'>
        <div className="flex items-start gap-4 align-middle">
          <button
            className="p-2 font-semibold bg-blue-800 rounded-lg text-white"
            onClick={(e) => {
              e.preventDefault();

              if (formData == null) {
                setFormData([{ ...initialFormData, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id, Date: visibleDate, ReceivedBy: userLogindata?.data?.name }]);
              } else {
                if (formData?.filter((e) => e.Date === visibleDate)?.length === 0) {
                  setFormData((prev) => [{ ...initialFormData, customerId: singlePatientData?._id, paitendId: singlePatientData?.customerId, doctorId: userLogindata?.data?._id, Date: visibleDate, ReceivedBy: userLogindata?.data?.name }, ...prev]);
                }
              }

              handleCtrlSS()
            }}
          >
            Add New
          </button>

          <div>
            <input
              onChange={(e) => {
                setVisibleDate(e.target.value);
              }}
              type="date"
              name=""
              id=""
              value={visibleDate}
              className='align-middle'
            />
          </div>
        </div>
        <div className='flex items-start gap-4'>
            <button className='p-2 font-semibold bg-blue-800 rounded-lg text-white' onClick={handleCustomFieldPost}>Save</button>
            <button className='p-2 font-semibold bg-blue-800 rounded-lg text-white' onClick={downloadPDF}>Download</button>
        </div>
        </div>
      </div>

      <div className="mainpaddLayout">
        <div className="form_controls mt-2 h-[120vh] overflow-y-scroll" ref={scrollContainerRef} style={{ overflowY: 'scroll', height: '100vh' }}>
          {formData === null ? (
            getAllPrescriptionData?.length !== 0 ? (
              <div className="text-center pt-[30vh]">
                <CustomSpinner />
              </div>
            ) : (
              <h1 className="text-2xl font-bold">No Records Available</h1>
            )
          ) : (
            formData
              .sort((a, b) => new Date(b.Date) - new Date(a.Date))
              ?.map((singlePrescriptionForm) => (
                <div>
                  <h2 className="text-black text-lg font-bold py-2 ps-5">Date: {format(new Date(singlePrescriptionForm?.Date), 'dd/MM/yyyy')}</h2>

                  <PrescriptionForm disabled={false} handelPriceTable={handelPriceTable} formData={singlePrescriptionForm} setFormData={setFormData} handelInputChange={handelInputChange} prescriptionScrollDate={singlePrescriptionForm?.Date} handleTableChange={handleTableChange} handleCtrlS={handleCtrlSSS} />
                </div>
                // format(new Date(singlePrescriptionForm?.Date), 'dd/MM/yyyy') !== format(new Date(visibleDate), 'dd/MM/yyyy') ? true : false
              ))
          )}
        </div>
      </div>

      <ToastContainer />
      <PaginationButtons
        onPreviousClick={() => {
          scrollContainerRef.current.scrollTop = 0;
          setpaginate({ ...paginate, page: paginate.page - 1 });
        }}
        onNextClick={() => {
          scrollContainerRef.current.scrollTop = 0;
          setpaginate({ ...paginate, page: paginate.page + 1 });
        }}
        isPreviousDisabled={paginate.page === 1}
        isNextDisabled={getAllPrescriptionData?.length < paginate.limit}
      />
    </div>
  );
};

const PrescriptionForm = ({ disabled, handelPriceTable, formData, setFormData, handelInputChange, handleTableChange,handleCtrlS }) => {
  const navigate = useNavigate();

  const { userLogindata } = useSelector((state) => state.AuthReducer);
    let { singlePatientData } = useSelector((state) => state.AdminReducer);

  return (
    <div className="prescriptionFormLayout flex items-center h-[180vh]" id={formData?.Date} autoFocus={true} name={formData?.Date}>
      <div className="leftFromSection h-[180vh] px-3 bg-slate-50 py-4" style={{ minWidth: '20vw' }}>
        <div className="border secondpartLeft p-2 rounded-lg">
          <CustomTextarea disabled={disabled} id={formData?.Date} label="Suggestions" placeholder="Enter Suggestions" onChange={handelInputChange} value={formData?.Suggestions} name="Suggestions" error={''} />
          <CustomTextarea disabled={disabled} id={formData?.Date} label="Reports Prescription" placeholder="Enter Report Prescription" onChange={handelInputChange} value={formData?.ReportsPrescription} name="ReportsPrescription" error={''} />
          <CustomTextarea disabled={disabled} id={formData?.Date} label="Probable Treatment" placeholder="Enter Probable Treatment" onChange={handelInputChange} value={formData?.ProbableTreatment} name="ProbableTreatment" error={''} />
          <CustomTextarea disabled={disabled} id={formData?.Date} label="Other" placeholder="Other" onChange={handelInputChange} value={formData?.Other} name="Other" error={''} />
        </div>
        <button className="bg-blue-800 text-white p-2 rounded-md mt-3" onClick={(e) => navigate('/appointment')}>
          Schedule Next Appointment
        </button>
        <div className="PriceTableDiv mt-4">
          <PriceTable disabled={disabled} handelPriceTable={handelPriceTable} setFormData={setFormData} formData={formData} handleTableChange={handleTableChange} />
        </div>
        <div className="PayUp mt-4">
          <div className="inputWork">
            <div className="mt-5">
              <label className="text-sm font-medium text-primary-900 mb-1">Mode Of Payment</label>
              <select disabled={disabled} id={formData?.Date} value={formData?.PaymentMode} name="PaymentMode" onChange={handelInputChange} className="w-full border border-primary-300 text-primary-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 p-2.5">
                <option value="" disabled>
                  Select Mode Of Payment
                </option>
                {['UPI', 'CASH'].map((item, index) => (
                  <option key={index} value={item} className="text-primary-400">
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <CustomInput disabled={disabled} id={formData?.Date} onChange={handelInputChange} label="Received By" placeholder="Enter Name" type="text" value={formData.ReceivedBy} name="ReceivedBy" />
            {/* <CustomInput disabled={disabled} id={formData?.Date} onChange={handelInputChange} label="Amount Received" placeholder="Enter Amount" type="number" value={formData.paid} name="paid" /> */}
          </div>
        </div>
      </div>
      <hr className="h-[150vh] bg-gray-500" style={{ width: '3px' }} />
      <div className="centerFromSection h-full w-full px-5 flex flex-col gap-10 py-4 bg-slate-50">
        <div className="p-2 border rounded-lg h-full">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-primary-900 mb-1">Patient History</label>
            <textarea disabled={disabled} id={formData?.Date} className="w-full border border-primary-300 text-primary-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 p-2.5 resize-vertical h-[170vh]" label="Symptoms" placeholder="Enter Patient History" onChange={handelInputChange} value={formData?.Symptoms} name="Symptoms" />
          </div>
        </div>
      </div>
      <hr className="h-[150vh] bg-gray-500" style={{ width: '3px' }} />
      <div className="rightFromSection h-[180vh] px-5 py-4 flex flex-col gap-5 bg-slate-50" style={{ maxWidth: '400px', minWidth: '350px' }}>
        <div className="PreviousReports border p-2 rounded rounded-lg">
          <ChildrenComponent disabled={disabled} id={formData?.Date} label="PREVIOUS REPORTS" handelInputChange={handelInputChange} formData={formData} setFormData={setFormData}  uploadType="previousReports" SectionType="PreviousReportNotes" />
        </div>
        <div className="PreviousTreatment border p-2 rounded rounded-lg">
          <ChildrenComponent disabled={disabled} id={formData?.Date} label="PREVIOUS TREATMENT" handelInputChange={handelInputChange} formData={formData} setFormData={setFormData} uploadType="previousTreatment" SectionType="PreviousTreatmentNotes" />
        </div>
        <div className="PreviousPictures border p-2 rounded rounded-lg">
          <ChildrenComponent disabled={disabled} id={formData?.Date} label="PREVIOUS PICTURES" handelInputChange={handelInputChange} formData={formData} setFormData={setFormData} uploadType="pictures" SectionType="PreviousPicturesNotes" />
        </div>
        <div>
          <h4 className="font-semibold">Medicine Prescription</h4>
          <div className="h-[15vh] overflow-y-scroll">
            <MedicinePrescriptionTable disabled={disabled} MedicinePrescription={formData?.MedicinePrescription} setFormData={setFormData} formData={formData} handleTableChange={handleTableChange} />
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Supplimentory Medicine</h4>
          <div className="h-[15vh] overflow-y-scroll">
            <SupplimentoryMedicineTable disabled={disabled} SupplimentoryMedicine={formData?.SupplimentoryMedicine} setFormData={setFormData} formData={formData} handleTableChange={handleTableChange} />
          </div>
        </div>

          <div className='flex mt-3 space-x-3'>
          <div className="pt-2">
            <button
              onClick={handleCtrlS}
              className="p-2 bg-blue-800 rounded-lg font-semibold text-white"
            >
              Save
            </button>
          </div>
          <div className="pt-2">
            <button
              onClick={(e) => {
                const link = `https://admin.adityahomoeopathicclinic.com/public/patients/feedback/${singlePatientData._id}`;
                // const link = `http://localhost:3000/public/patients/feedback/${singlePatientData._id}`;

             // Copy to clipboard
             navigator.clipboard.writeText(link)
               .then(() => {
                 toast.success("Link copied to clipboard!", { position: toast.POSITION.TOP_RIGHT });
               })
               .catch(() => {
                 toast.error("Failed to copy link", { position: toast.POSITION.TOP_RIGHT });
               });
              }}
              className="p-2 bg-blue-800 rounded-lg font-semibold text-white"
            >
              Feedback
            </button>+
          </div>
          <div className='pt-2'>
          <button
              onClick={(e) => {
                const link = `https://admin.adityahomoeopathicclinic.com/public/patients/reports/${formData._id}/${singlePatientData._id}`;
                // const link = `http://localhost:3000/public/patients/reports/${formData._id}/${singlePatientData._id}`;
                
             // Copy to clipboard
             navigator.clipboard.writeText(link)
               .then(() => {
                 toast.success("Link copied to clipboard!", { position: toast.POSITION.TOP_RIGHT });
               })
               .catch(() => {
                 toast.error("Failed to copy link", { position: toast.POSITION.TOP_RIGHT });
               });
              }}
              className="p-2 bg-blue-800 rounded-lg font-semibold text-white"
            >
              Upload Documents
        </button>
        </div>
          </div>
          <div className='flex mt-2 space-x-3'>
        {userLogindata?.data.role === 'MainDoctor' && (
          <div className="">
            <button
              onClick={(e) => {
                window.alert('are you sure want to delete?');
                toast.loading('deleting...');
                deletePrescription(formData?._id);
                console.log("deletion Id", formData?._id)
              }}
              className="p-2 bg-red-500 rounded-lg font-semibold text-white"
            >
              Delete Record
            </button>
          </div>
        )}
        
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export const ChildrenComponent = ({ disabled, id, label, handelInputChange, formData, setFormData, uploadType, SectionType }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const [showImage, setShowImages] = useState(false);

  const handleCloseModal = () => setIsModalOpen(false);
  const handleImageCloseModal = () => setShowImages(false);

  const handleFileUpload = async (file) => {
    if (file) {
      const res = await dispatch(UploadFile(file, formData?._id, uploadType, 'prescription'));

      const uploadedFileId = res?.data; // Assuming res.data contains the uploaded file ID

      console.log(uploadedFileId)

      // ⬇️ Update formData immediately
setFormData((prev) =>
  prev?.map((item) =>
    item.Date === id   // match the right prescription by Date (or unique key)
      ? { ...item, [uploadType]: uploadedFileId }
      : item
  )
);

      setIsModalOpen(false);
    }
  };

  const handleImageUpload = async (file) => {
    if (file) {
      const res = await dispatch(UploadImages(file, formData?._id, uploadType, 'prescription'));

      const uploadedImageIds = res.data; // Assuming res.data is an array of uploaded image IDs

      console.log(uploadedImageIds,"<--- uploadedImageIds")

      // ⬇️ Add uploaded image(s) to state
setFormData((prev) =>
  prev.map((item) =>
    item.Date === id
      ? { ...item, [uploadType]: [...(item[uploadType] || []), ...uploadedImageIds] }
      : item
  )
);
      toast.success('Images uploaded');
      setIsModalOpen(false);
    }
  };

  const handleDelete = async () => {
    if (uploadType !== 'pictures') {
      await dispatch(RemoveFile(formData?.[uploadType], formData?._id, uploadType, 'prescription'));

      // ⬇️ Reset file reference in state
setFormData((prev) =>
  prev?.map((item) =>
    item.Date === id
      ? { ...item, [uploadType]: null }
      : item
  )
);
    } else {
      await dispatch(DeleteImages({ fileIds: formData?.[uploadType] }, formData?._id, 'prescription'));

      // ⬇️ Reset images in state
setFormData((prev) =>
  prev?.map((item) =>
    item.Date === id
      ? { ...item, [uploadType]: [] }
      : item
  )
);
    }
  };

  return (
    <div className="ChildernMain flex flex-col gap-2">
      <h4 className="font-semibold">{label}</h4>
      <label className="text-xs p-0 m-0">
        {uploadType !== 'pictures'
          ? (formData?.[uploadType] ? '1 File' : 'No File Uploaded')
          : `${formData?.[uploadType]?.length || 0} image uploaded`}
      </label>

      <div className="pChilldrenControls flex gap-5">
        <button disabled={disabled} className="border p-2 py-1 rounded bg-neutral-400" onClick={() => setIsModalOpen(uploadType)}>
          <p className="text-xs font-semibold text-white">UPLOAD</p>
        </button>

        <button disabled={disabled} className="border p-2 py-1 rounded bg-neutral-400" onClick={handleDelete}>
          <p className="text-xs font-semibold text-white">DELETE</p>
        </button>

        {formData?.[uploadType]?.length > 0 || formData?.[uploadType] ? (
          <button disabled={disabled} className="border p-2 py-1 rounded bg-neutral-400">
            <p
              className="text-xs font-semibold text-white"
              onClick={() => {
                uploadType !== 'pictures'
                  ? window.open(`${END_POINT}/prescription/get/${formData?.[uploadType]}`)
                  : setShowImages(true);
              }}
            >
              VIEW
            </p>
          </button>
        ) : null}
      </div>

      <div className="noteField">
        <label className="text-sm font-medium text-primary-900 mb-1">Note</label>
        <textarea
          disabled={disabled}
          id={id}
          className="w-full border border-primary-300 text-primary-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 p-2.5 resize-vertical"
          placeholder="Enter Note"
          onChange={handelInputChange}
          value={formData?.[SectionType]}
          name={SectionType}
        />
      </div>

      {isModalOpen !== 'pictures'
        ? <FileUploadModal isOpen={isModalOpen} closeModal={handleCloseModal} onFileUpload={handleFileUpload} uploadType={uploadType} />
        : <ImageUploadModal isOpen={isModalOpen} closeModal={handleCloseModal} onImageUpload={handleImageUpload} />}

      {showImage && <ImageShowModal isOpen={showImage} closeModal={handleImageCloseModal} Images={formData?.[uploadType]} />}
    </div>
  );
};

function MedicinePrescriptionTable({ disabled, MedicinePrescription, setFormData, formData, handleTableChange }) {

    const dispatch = useDispatch();

    useEffect(()=>{
      dispatch(getAllMedicines())
    },[])
  
    let { getallMedicines } = useSelector((state) => state.medicines);
    let { getmedicinePotency } = useSelector((state) => state.medicines);

    const medicineSuggestions = getallMedicines.map(medicine => medicine.nameOfMedicine);

    let {potency,duration} = useSelector((state) => state.dropDown.getallDropDowns?.[0])

  const handleMedicineNameChange = (e, index) => {

    const selectedName = e.target.value;
    const selectedMedicine = getallMedicines.find(med => med.nameOfMedicine === selectedName);

    const updatedMedicinePrescription = { ...MedicinePrescription };
    updatedMedicinePrescription[index] = {
      ...updatedMedicinePrescription[index],
      name: e.target.value,
      // duration: '2 weeks',
      // potency:selectedMedicine ? selectedMedicine.potencyOrPower : ''
    };
    // setFormData({ ...formData, MedicinePrescription: updatedMedicinePrescription });
    // setFormData((prev) => prev?.map((item) => (item?.Date === ukey ? { ...item, MedicinePrescription: updatedMedicinePrescription } : item)));
    handleTableChange(e, updatedMedicinePrescription);
    dispatch(getMedicinePotency(selectedName));
  };

  const [data, setData] = useState(MedicinePrescription);
  const inputRefs = useRef([]);


  useEffect(() => {
    if (!MedicinePrescription) {
      // Display a single initial row if MedicinePrescription doesn't exist
      setData({ 0: { name: '', duration: '2 weeks', potency: '' } });
    }
    setData(MedicinePrescription);
  }, [MedicinePrescription]);

  const addRow = (e, newIndex) => {
    let updatedData = { ...formData?.MedicinePrescription, [newIndex]: { name: '', duration: '2 weeks', potency: '' } };
    handleTableChange(e, updatedData);
    setData((prev) => ({ ...prev, [newIndex]: { name: '', duration: '2 weeks', potency: '' } }));
    setTimeout(() => focusOnInput(newIndex), 0);
  };

  const removeRow = (e, index) => {
    if (Object.keys(MedicinePrescription).length === 1) return; // Ensure at least one row remains
    const updatedMedicinePrescription = { ...MedicinePrescription };
    delete updatedMedicinePrescription[index];
    handleTableChange(e, updatedMedicinePrescription);
    const newData = { ...data };
    delete newData[index];
    setData(newData);
    setTimeout(() => focusOnInput(index), 0);
  };

  const handleDurationChange = (e, index) => {
    const updatedMedicinePrescription = { ...MedicinePrescription };
    if (updatedMedicinePrescription[index]) {
      // Check if the index exists in MedicinePrescription
      updatedMedicinePrescription[index] = {
        ...updatedMedicinePrescription[index],
        duration: e.target.value,
      };
      handleTableChange(e, updatedMedicinePrescription);
    }
  };

    const handlePotencyChange = (e, index) => {
    const updatedMedicinePrescription = { ...MedicinePrescription };
    if (updatedMedicinePrescription[index]) {
      // Check if the index exists in MedicinePrescription
      updatedMedicinePrescription[index] = {
        ...updatedMedicinePrescription[index],
        potency: e.target.value,
      };
      handleTableChange(e, updatedMedicinePrescription);
    }
  };

  const focusOnInput = (index) => {
    if (inputRefs.current[index]) {
      inputRefs.current[index].focus();
    }
  };

  return (
    <div>
      <table className="min-w-full divide-y divide-gray-200 border border-gray-300">
        <thead>
          <tr className="text-left text-xs bg-primary-400 font-medium text-primary-50 uppercase tracking-wider">
            <th className="px-4 py-1 border border-gray-300 w-24">Name</th>
            <th onClick={addRow} className="px-4 py-1 border border-gray-300 w-20">
              Potency
            </th>
            <th onClick={addRow} className="px-4 py-1 border border-gray-300 w-20">
              Duration
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {Object.entries(data || {}).map(([index, row]) => (
            <tr key={index}>
              <td className="text-center z-2">
                <MedicineNameSuggestion disabled={disabled} id={formData?.Date} value={row?.name} onChange={(e) => handleMedicineNameChange(e, index)} suggestions={medicineSuggestions} name={'MedicinePrescription'} />

              </td>
              <td className="text-center border-l border-gray-950">
                <input
                  disabled={disabled}
                  type="text"
                  className="outline-0 w-20"
                  name="MedicinePrescription"
                  id={formData?.Date}
                  value={row?.potency}
                  onChange={(e) => handlePotencyChange(e, index)}
                  // list="potency-suggestions"
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      // addRow(e, Object.keys(data).length);
                      e.preventDefault();
                    } else if (e.key === 'Delete') {
                      removeRow(e, index);
                      e.preventDefault();
                    }
                  }}
                  ref={(input) => (inputRefs.current[index] = input)}
                />
                {/* <datalist id="potency-suggestions">
                  {potency.map((suggestion, index) => (
                    <option key={index} value={suggestion} />
                  ))}
                </datalist> */}
              </td>
              <td className="text-center border-l border-gray-950">
                <input
                  disabled={disabled}
                  type="text"
                  className="outline-0 w-20"
                  name="MedicinePrescription"
                  id={formData?.Date}
                  value={row?.duration}
                  onChange={(e) => handleDurationChange(e, index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      addRow(e, Object.keys(data).length);
                      e.preventDefault();
                    } else if (e.key === 'Delete') {
                      removeRow(e, index);
                      e.preventDefault();
                    }
                  }}
                  list="duration-suggestions"
                  ref={(input) => (inputRefs.current[index] = input)}
                />
                <datalist id="duration-suggestions">
                  {duration.map((suggestion, index) => (
                    <option key={index} value={suggestion} />
                  ))}
                </datalist>
              </td>


            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SupplimentoryMedicineTable({ disabled, SupplimentoryMedicine, setFormData, formData, handleTableChange }) {
    let { getallMedicines } = useSelector((state) => state.medicines);

    const medicineSuggestions = getallMedicines.map(medicine => medicine.nameOfMedicine);

  const handleMedicineNameChange = (e, index) => {

    const selectedName = e.target.value;

    const selectedMedicine = getallMedicines.find(med => med.nameOfMedicine === selectedName);

    const updatedSupplimentoryMedicine = { ...SupplimentoryMedicine };
    updatedSupplimentoryMedicine[index] = {
      ...updatedSupplimentoryMedicine[index],
      name: selectedName,
      // duration: selectedMedicine ? selectedMedicine.quantity : '',
    };
    handleTableChange(e, updatedSupplimentoryMedicine);
  };

  const [data, setData] = useState(SupplimentoryMedicine);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!SupplimentoryMedicine) {
      // Display a single initial row if SupplimentoryMedicine doesn't exist
      setData({ 0: { name: '', duration: '', fees: '',quantity:'' } });
    }
    setData(SupplimentoryMedicine);
  }, [SupplimentoryMedicine]);

  const addRow = (e, newIndex) => {
    let updatedData = { ...formData?.SupplimentoryMedicine, [newIndex]: { name: '', duration: '', fees: '', quantity: '' } };
    handleTableChange(e, updatedData);
    setData((prev) => ({ ...prev, [newIndex]: { name: '', duration: '', fees: '', quantity: '' } }));
    setTimeout(() => focusOnInput(newIndex), 0);
  };

  const removeRow = (e, index) => {
    if (Object.keys(SupplimentoryMedicine).length === 1) return; // Ensure at least one row remains
    const updatedMedicinePrescription = { ...SupplimentoryMedicine };
    delete updatedMedicinePrescription[index];
    handleTableChange(e, updatedMedicinePrescription);
    const newData = { ...data };
    delete newData[index];
    setData(newData);
    setTimeout(() => focusOnInput(index), 0);
  };

  const handleDurationChange = (e, index) => {
    const updatedSupplimentoryMedicine = { ...SupplimentoryMedicine };
    if (updatedSupplimentoryMedicine[index]) {
      // Check if the index exists in MedicinePrescription
      updatedSupplimentoryMedicine[index] = {
        ...updatedSupplimentoryMedicine[index],
        duration: e.target.value,
      };
      handleTableChange(e, updatedSupplimentoryMedicine);
    }
  };

  const handleFeedChange = (e, index) => {
    const updatedSupplimentoryMedicine = { ...SupplimentoryMedicine };
    if (updatedSupplimentoryMedicine[index]) {
      // Check if the index exists in SupplimentoryMedicine
      updatedSupplimentoryMedicine[index] = {
        ...updatedSupplimentoryMedicine[index],
        fees: e.target.value,
      };
      handleTableChange(e, updatedSupplimentoryMedicine);
    }
  };

    const handleQuantityChange = (e, index) => {
    const updatedSupplimentoryMedicine = { ...SupplimentoryMedicine };
    if (updatedSupplimentoryMedicine[index]) {
      // Check if the index exists in SupplimentoryMedicine
      updatedSupplimentoryMedicine[index] = {
        ...updatedSupplimentoryMedicine[index],
        quantity: e.target.value,
      };
      handleTableChange(e, updatedSupplimentoryMedicine);
    }
  };

  const focusOnInput = (index) => {
    if (inputRefs.current[index]) {
      inputRefs.current[index].focus();
    }
  };

  return (
    <table className="min-w-full divide-y divide-gray-200 border border-gray-300">
      <thead>
        <tr className="text-left text-xs bg-primary-400 font-medium text-primary-50 uppercase tracking-wider">
          <th className="px-4 py-1 border border-gray-300 w-32">Name</th>
          <th onClick={() => addRow(Object.keys(data).length)} className="px-2 py-1 border border-gray-300 max-w-10">
            Duration
          </th>
          <th onClick={() => addRow(Object.keys(data).length)} className="px-4 py-1 border border-gray-300 w-10">
            Fees
          </th>
          <th onClick={() => addRow(Object.keys(data).length)} className="px-4 py-1 border border-gray-300 w-10">
            QTY
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {Object.entries(data || {}).map(([index, row]) => (
          <tr key={index}>
            <td className="text-center ">
              <MedicineNameSuggestion disabled={disabled} id={formData?.Date} value={row?.name} onChange={(e) => handleMedicineNameChange(e, index)} suggestions={medicineSuggestions} name="SupplimentoryMedicine" />
            </td>
            <td className="text-center border-l border-gray-950">
              <input disabled={disabled} id={formData?.Date} name="SupplimentoryMedicine" type="text" className="outline-0 max-w-10" value={row?.duration} onChange={(e) => handleDurationChange(e, index)} />
            </td>
            <td className="text-center border-l border-gray-950">
              <input
                disabled={disabled}
                id={formData?.Date}
                type="text"
                className="outline-0 w-10"
                name="SupplimentoryMedicine"
                value={row?.fees}
                onChange={(e) => handleFeedChange(e, index)}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    // addRow(e, Object.keys(data).length);
                    e.preventDefault();
                  } else if (e.key === 'Delete') {
                    removeRow(e, index);
                    e.preventDefault();
                  }
                }}
                ref={(input) => (inputRefs.current[index] = input)}
              />
            </td>
            <td className="text-center border-l border-gray-950">
              <input
                disabled={disabled}
                id={formData?.Date}
                type="text"
                className="outline-0 w-10"
                name="SupplimentoryMedicine"
                value={row?.quantity}
                onChange={(e) => handleQuantityChange(e, index)}
                onKeyDown={(e) => {
                  if (e.key === 'Tab') {
                    addRow(e, Object.keys(data).length);
                    e.preventDefault();
                  } else if (e.key === 'Delete') {
                    removeRow(e, index);
                    e.preventDefault();
                  }
                }}
                ref={(input) => (inputRefs.current[index] = input)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MedicineNameSuggestion({ disabled, value, onChange, suggestions, id, name }) {
  return (
    <div>
      <input disabled={disabled} id={id} name={name} className="focus:outline-0 w-28 " type="text" value={value} onChange={onChange} list="medicine-suggestions" placeholder="Select Medicine Name" />
      <datalist id="medicine-suggestions">
        {suggestions.map((suggestion, index) => (
          <option key={index} value={suggestion} />
        ))}
      </datalist>
    </div>
  );
}


const PriceTable = ({ disabled, handelPriceTable, PaymentDetails, setFormData, formData }) => {

const handleEnterKey = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    const inputs = document.querySelectorAll("tbody input:not([disabled])"); // all enabled inputs in tbody
    const index = Array.from(inputs).indexOf(e.target);
    if (index >= 0 && index < inputs.length - 1) {
      inputs[index + 1].focus(); // focus next input
    }
  }
};


  // console.log("formData from price table", formData);
  return (
    <table className="min-w-full divide-y divide-gray-200 border border-gray-300">
      <thead>
        <tr className="text-center text-xs bg-primary-400 font-medium text-primary-50 uppercase tracking-wider">
          <th colSpan={2} className="px-4 py-1 border border-gray-300">
            Payment Details
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        <tr className="p-2">
          <td className="ps-2" style={{ width: '70%' }}>
            Consultation charges
          </td>
          <td style={{ width: '30%' }} className="border-s border-black">
            <input disabled={disabled} onKeyDown={handleEnterKey} type="text" id={formData?.Date} name="consultation_charges" onChange={handelPriceTable} className="w-full text-center" value={formData?.PaymentDetails?.consultation_charges || ""} />
          </td>
        </tr>

        <tr>
          <td style={{ width: '70%' }} className="ps-2">
            Followup / Medicine Charges
          </td>
          <td style={{ width: '30%' }} className="border-s border-black">
            <input disabled={disabled} onKeyDown={handleEnterKey} type="text" id={formData?.Date} name="followup_medicine_charges" onChange={handelPriceTable} className="w-full text-center" value={formData?.PaymentDetails?.followup_medicine_charges || ""} />
          </td>
        </tr>

        <tr>
          <td style={{ width: '70%' }} className="ps-2">
            Supplimentary Medicine Charges
          </td>
          <td style={{ width: '30%' }} className="border-s border-black">
            <input disabled={disabled} onKeyDown={handleEnterKey} type="text" id={formData?.Date} name="supplimentary_charges" onChange={handelPriceTable} className="w-full text-center" value={formData?.PaymentDetails?.supplimentary_charges || ""} />
          </td>
        </tr>


        {/* --- Dynamic "Other" fields --- */}
        {[1, 2, 3].map((num) => (
          <tr key={num}>
            <td style={{ width: "70%" }} className="ps-2 flex items-center gap-2">
              <input
                disabled={disabled}
                onKeyDown={handleEnterKey}
                type="text"
                id={formData?.Date}
                name={`others_${num}_label`}
                placeholder={`Others ${num}`}
                onChange={handelPriceTable}
                className="border-b border-gray-300 w-full"
                value={
                  formData?.PaymentDetails?.[`others_${num}_label`]
                }
              />
            </td>
            <td style={{ width: "30%" }} className="border-s border-black">
              <input
                disabled={disabled}
                onKeyDown={handleEnterKey}
                type="text"
                id={formData?.Date}
                name={`others_${num}`}
                onChange={handelPriceTable}
                className="w-full text-center"
                value={formData?.PaymentDetails?.[`others_${num}`] || ""}
              />
            </td>
          </tr>
        ))}

        <tr>
          <td style={{ width: '70%' }} className="ps-2">
            Previous Balance / Deposits
          </td>
          <td style={{ width: '30%' }} className="border-s border-black" >
            <input disabled={true} onKeyDown={handleEnterKey} type="text" id={formData?.Date} name="previous_balance_deposits" onChange={handelPriceTable} className="w-full text-center" value={formData?.PaymentDetails?.previous_balance_deposits || 0} />
            {/* <div className="w-full text-center">
            {formData?.PaymentDetails?.previous_balance_deposits}
            </div> */}
          </td>
        </tr>

        <tr>
          <td style={{ width: '70%' }} className="font-bold border-t border-black p-2">
            Total Payable Amount
          </td>
          <td className="font-bold border-t border-black" style={{ width: '30%' }}>
            {formData?.total || 0}
          </td>
        </tr>

        <tr>
          <td style={{ width: '70%' }} className="ps-2">
            Amount Received
          </td>
          <td style={{ width: '30%' }} className=" border-black">
            <input disabled={disabled} type="text" id={formData?.Date} name="paid" onChange={handelPriceTable} className="w-full text-center" value={formData?.PaymentDetails?.paid || ""} />
          </td>
        </tr>

        <tr>
          <td style={{ width: '70%' }} className="font-bold border-black p-2">
            Remaining
          </td>
          <td className="font-bold border-black" style={{ width: '30%' }}>
            {formData?.remaining || 0}
          </td>
        </tr>
        
        {/* Add more rows as needed */}
      </tbody>
    </table>
  );
};

export default AddPrescription;
