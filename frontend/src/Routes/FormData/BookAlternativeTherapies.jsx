import CustomSpinner from "../../Components/CommonComponents/CustomSpinner"
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {deleteBookAlternativeTherapies, getAllBookAlternativeTherapies} from "../../Redux/Store/API/FormsData/BookAlternativeTherapies"
import { useEffect, useState } from "react";
import { setClinicProfile } from "../../Redux/AdminReducer/action";
const headings = ["firstname", "lastname", "mobileNo","therapyName","address","city","state","country","gender","pincode"]

const BookAlternativePackageFormData = () => {

  const dispatch = useDispatch()
  const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);

  const {getallBookAlternativeTherapies,error,loading,totalPages, currentPage} = useSelector((state) => state.bookAlternativeTherapies)

  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(()=>{
      dispatch(getAllBookAlternativeTherapies({page,limit}))
  },[dispatch,page])

  const handlePrev = () => {
      if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
      if (page < totalPages) setPage(page + 1);
  };


  return (
    <div>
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
        <div className="w-[85vw] text-center gap-5  h-[80vh]">
        <GenerateTableType3 headers={["First Name", "Last Name", "Mobile No","Therapy Name", "Address", "City", "State", "Country", "Gender", "Pincode"]} page={page} limit={limit} data={getallBookAlternativeTherapies} title="Book Alternative Therapies" />
      </div>

            <div className="flex justify-center items-center mt-4 gap-3">
              <button
                onClick={handlePrev}
                disabled={page === 1}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                onClick={handleNext}
                disabled={page === totalPages}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>

    </div>
  )
}

export default BookAlternativePackageFormData;

export const GenerateTableType3 = ({ headers, data, title, page,limit }) => {

  const dispatch = useDispatch()
  const [selectedRow,setSelectedRow] = useState()

  const handleSubmit = async (id) => {
    console.log(id)
    await dispatch(deleteBookAlternativeTherapies(id))
    await dispatch(getAllBookAlternativeTherapies({page,limit}))
  }

  useEffect(() => {
    dispatch(setClinicProfile());
  }, []);
 
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg pb-5">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 ">{title}</h3>
      </div>
      <div className=" overflow-y-auto">
        {data ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                {(headers)?.map((header, index) => (
                  <th key={index} className="py-2 text-black px-4 border-b border-gray-200 text-center font-bold text-xs uppercase tracking-wider">
                    {header}
                  </th>
                ))}
                <th className="py-2 text-black px-4 border-b border-gray-200 text-center font-bold text-xs uppercase tracking-wider">
                  {"Actions"}
                </th>
              </tr>

            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data?.length > 0 ? (
                data?.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {headings?.map((ui, ikey) => (
                      <td key={ikey} className={`py-2 px-4 border-b border-gray-200 text-sm 'bg-gray-50'`}>
                        {row?.[ui]}
                      </td>
                    ))}
                    <td className="space-x-2">
                      <button className="text-primary-100" onClick={() => setSelectedRow(row)}>Show</button>
                      <button className="text-rose-500" onClick ={ () => handleSubmit(row._id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-4 text-center align-middle w-[85vw] h-[30vh]">
                    <h3 className="text-gray-500 text-lg">No Data</h3>
                  </td>
                </tr>
              )}
            </tbody>


          </table>
        ) : (
          <CustomSpinner height={20} />
        )}
      </div>



      
      <ToastContainer />

      <Modal
        isOpen={!!selectedRow}
        onClose={() => setSelectedRow(null)}
        data={selectedRow || {}}
      />
      
    </div>


  );
};

export const Modal = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null; // don’t render if closed

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-[600px] max-h-[80vh] overflow-y-auto p-6">
        <h2 className="text-xl font-bold mb-4">Patient Details</h2>

        <div className="space-y-2 text-left pl-4">
          <p><strong>Firstname:</strong> {data.firstname}</p>
          <p><strong>Lastname:</strong> {data.lastname}</p>
          <p><strong>Mobile No:</strong> {data.mobileNo}</p>
          <p><strong>City:</strong> {data.city}</p>
          <p><strong>State:</strong> {data.state}</p>
          <p><strong>Country:</strong> {data.country}</p>
          <p><strong>Gender:</strong> {data.gender}</p>
          <p><strong>Pincode:</strong> {data.pincode}</p>
          <p><strong>Therapy Name:</strong> {data.therapyName}</p>

        </div>

        <label className="block mt-4 mb-2 font-semibold text-left pl-4">Address:</label>
        <textarea
          className="w-full h-40 border rounded p-2 resize-y overflow-auto text-sm"
          readOnly
          value={data.address}
        />

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary-100 text-white rounded hover:bg-primary-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};