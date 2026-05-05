import axios from "axios";
import ModalCustom from "../../Components/CommonComponents/ModalCustomPopup";
import { DeleteImages, END_POINT, getJwtToken, RemoveFile, setClinicProfile, UploadFile, UploadImages } from "../../Redux/AdminReducer/action";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { FileUploadModal, ImageShowModal, ImageUploadModal } from "../../Components/CommonComponents/PrescriptionUploadModal";

const verifyphone = async (phone) => {
  try {
    const result = await axios.post(`${END_POINT}/customer/000/verifyPhone`, { phone: phone });
    return result?.data;
  } catch (error) {
    // toast.error(error?.response?.data || "Something went wrong");
    console.log(error);
    toast.error("Something went wrong while fetching data");
  }
};

const fetchPrescription = async (id) => {
  try {
    const result = await axios.get(`${END_POINT}/prescription/${id}`);
    return result?.data;
  } catch (error) {
    // toast.error(error?.response?.data || "Something went wrong");
    console.log(error);
    toast.error("Something went wrong while fetching data");
  }
};


const UploadFiles = async (data, customerId) => {
  const formData = new FormData();

  data?.forEach((ifile) => {
      formData.append('file', ifile)
  })
  try {
      toast.loading('uploading....')
      const result = await axios.post(`${END_POINT}/customer/externalUploads/${customerId}`, formData);
      toast.dismiss()
      toast.success('files uploaded....')
      return true
  } catch (error) {
      toast.error(error?.response?.data || 'Something went wrong');
      toast.dismiss()
      toast.error('Image Upload Failed')
      console.log('Check Error', error)

  }
}

const UploadPatientReports = () => {
  const [iphone, setiphone] = useState();
  const [patientData, setPatientData] = useState(null)
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formData, setFormData] = useState();
  console.log('formData', formData)
  const [trigger,setTrigger] = useState(0)
  console.log('trigger', trigger)

  const {prescriptionId,patientId} = useParams()

  const fetchSingleItem = async (id) => {
  try {
    const result = await axios.get(`${END_POINT}/customer/${id}`);
    return result;
  } catch (error) {
    toast.error(error?.response?.data || 'Something went wrong');
    console.log(error);
  }
};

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
  },[ ])

    useEffect(() => {
      fetchPrescription(prescriptionId).then((e) => {
        setFormData(e);
      });
  }, []);

  const handleFileChange = (e) => {
    Array.from(e.target.files).forEach((image_file) => {
      setSelectedFiles((prev) => [...prev, image_file]);
    });
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prev) => prev.filter((file, i) => i !== index));
  };

  const handleUploadFiles = async () => {
    await UploadFiles(selectedFiles, patientData?._id)
  };
    const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);
      const dispatch = useDispatch();

    useEffect(() => {
      dispatch(setClinicProfile());
    }, []);

      const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const id = formData?.Date

  return (
    <div className="h-fit min-h-[100vh] w-full bg-white p-10">
            <div className="flex gap-2 pb-2">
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
      <h1 className="text-4xl my-5 bg-p">Upload Reports</h1>
      <div>
      {
      patientData !== null  ?(
        <div>
          <div className="w-full h-10 bg-gray-200 mb-3 flex items-center gap-5 px-10">
            <div className="text-black text-lg">{patientData?.firstName} - {patientData?.surname}</div>
          </div>
          {/* <div className="uploadSection">
          <div className="flex flex-col gap-2">
            <input id="file-input" type="file" onChange={handleFileChange} multiple={true} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 truncate" />
          </div>

      <div className="files-selected flex flex-col gap-2 mt-10 bg-slate-200 p-5 h-[60vh] overflow-y-auto">
        {selectedFiles?.map((f, index) => (
          <div className="flex justify-between items-center py-2 px-4 border-b border-gray-200 bg-white rounded-lg" key={index}>
            <div className="text-gray-700 text-lg">{f?.name}</div>
            <button onClick={() => handleRemoveFile(index)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded">
              X
            </button>
          </div>
        ))}
      </div>
      <button onClick={handleUploadFiles} className="mx-auto mt-2 bg-blue-500 text-xl hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
        Submit
      </button>
          </div> */}
          <ChildrenComponent  label="PREVIOUS REPORTS" id={id}  formData={formData} setFormData={setFormData} uploadType="previousReports" SectionType="customer" />
          <ChildrenComponent  label="PREVIOUS TREATMENT" id={id} formData={formData} setFormData={setFormData} uploadType="previousTreatment" SectionType="customer" />
          <ChildrenComponent  label="Pictures" id={id} formData={formData} setFormData={setFormData} uploadType="pictures" SectionType="customer" setTrigger={setTrigger} />
        </div>
        ):(
          <>
          <h1>No Patient Data</h1>
          </>
        )
        }
        </div>
    </div>
  );
};

export default UploadPatientReports;


 const ChildrenComponent = ({ disabled, id, label, handelInputChange, formData, setFormData, uploadType, SectionType,setTrigger }) => {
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
// setFormData((prev=[]) =>
//   prev?.map((item) =>
//     item.Date === id   // match the right prescription by Date (or unique key)
//       ? { ...item, [uploadType]: uploadedFileId }
//       : item
//   )
// );

setFormData((prev) => {
  const safePrev = prev || {};

  return {
    ...safePrev,
    [uploadType]: [
      ...(Array.isArray(safePrev[uploadType]) ? safePrev[uploadType] : []),
      uploadedFileId,
    ],
  };
});


      setIsModalOpen(false);
    }
  };

  const handleImageUpload = async (file) => {
    if (file) {
      const res = await dispatch(UploadImages(file, formData?._id, uploadType, 'prescription'));

      const uploadedImageIds =  Array.isArray(res?.data) ? res.data : [];// Assuming res.data is an array of uploaded image IDs

      console.log(uploadedImageIds,"<--- uploadedImageIds")

      // ⬇️ Add uploaded image(s) to state
// setFormData((prev=[]) =>
//   prev?.map((item) =>
//     item.Date === id
//       ? { ...item, [uploadType]: [...(item[uploadType] || []), ...uploadedImageIds] }
//       : item
//   )
// );

setFormData((prev) => {
  const safePrev = prev || {};

  return {
    ...safePrev,
    [uploadType]: [
      ...(Array.isArray(safePrev[uploadType]) ? safePrev[uploadType] : []),
      ...uploadedImageIds, // can be single id or array
    ],
  };
});




      toast.success('Images uploaded');
      setIsModalOpen(false);
    }
  };

  const handleDelete = async () => {
    if (uploadType !== 'pictures') {
      await dispatch(RemoveFile(formData?.[uploadType], formData?._id, uploadType, 'prescription'));

      // ⬇️ Reset file reference in state
setFormData((prev) => ({
  ...prev,
  [uploadType]: null,
}));

    } else {
      console.log(formData?.[uploadType]);
      await dispatch(DeleteImages({ fileIds: formData?.[uploadType] }, formData?._id, 'prescription'));

      // ⬇️ Reset images in state
setFormData((prev = {}) => ({
  ...prev,
  [uploadType]: null, // or [] depending on your reset requirement
}));

    }
  };

  return (
    <div className="pt-8 ">
    <div className="ChildernMain flex flex-col gap-2  items-center justify-center  ">
      <h4 className="font-semibold">{label}</h4>
      <label className="text-xs p-0 m-0">
        {uploadType !== 'pictures'
          ? (formData?.[uploadType] ? '1 File' : 'No File Uploaded')
          : `${formData?.[uploadType]?.length || 0} image uploaded`}
      </label>

      <div className="pChilldrenControls flex gap-5 ">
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

      <div className="noteField pt-2">
        {/* <label className="text-sm font-medium text-primary-900 mb-1">Note</label>
        <textarea
          disabled={disabled}
          id={id}
          className="w-full border border-primary-300 text-primary-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 p-2.5 resize-vertical"
          placeholder="Enter Note"
          onChange={handelInputChange}
          value={formData?.[SectionType]}
          name={SectionType}
        /> */}
      </div>

      {isModalOpen !== 'pictures'
        ? <FileUploadModal isOpen={isModalOpen} closeModal={handleCloseModal} onFileUpload={handleFileUpload} uploadType={uploadType} />
        : <ImageUploadModal isOpen={isModalOpen} closeModal={handleCloseModal} onImageUpload={handleImageUpload} setTrigger={setTrigger} />}

      {showImage && <ImageShowModal isOpen={showImage} closeModal={handleImageCloseModal} Images={formData?.[uploadType]} />}
    </div>
    </div>
  );
};
