import { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllDropDowns,deleteDropDown ,createDropDown } from '../Redux/Store/API/DropDownApi'
import styles from './DropDown.module.css';
import { setClinicProfile } from "../Redux/AdminReducer/action";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios"

export let BaseUrl

if (window.location.protocol === 'http:') {
    BaseUrl = `http://localhost:5500/`
}
else {
    BaseUrl = `https://${window.location.host}/api/`
}


const DropDownOption = () => {
  const [dropdownData, setDropdownData] = useState([]);
  const [selectedValues, setSelectedValues] = useState([]);
  const [keys, setKeys] = useState('');
  const [values, setValues] = useState('');
  const [i,setI]=useState("")
  const dispatch = useDispatch()

  const {getallDropDowns, loading, error} = useSelector((state) => state.dropDown);
  const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);
  // console.log(getallDropDowns, 'dropdown data from redux')

  useEffect(() => {
   dispatch(getAllDropDowns())
  }, [dispatch]);

        useEffect(() => {
      dispatch(setClinicProfile());
    }, []);

    useEffect(() => {
      if(getallDropDowns?.length > 0 ){
        const apiData = getallDropDowns[0];

    const formattedData = Object.keys(apiData).map((key) => ({
      name: key,
      value: apiData[key],
    }));

    if (keys) {
      let keysdata = formattedData.find(d => d.name === keys);
      setSelectedValues(keysdata?.value || []);
    }

    setDropdownData(formattedData);
  }

  }, [getallDropDowns, keys]);


//   const fetchDropdownData = async (path) => {
//     try {
//       const res = await apiaxios.get(`${BaseUrl}${path}`);
//       if (res.data.data[0]) {
//         const apiData = res.data.data[0];
//         const formattedData = Object.keys(apiData).map((key) => ({
//           name: key,
//           value: apiData[key],
//         }));
//         if(keys){
//           let keysdata = formattedData?.filter(d=>d?.name===keys)?.[0]
//           console.log(keysdata, 'wat is this now')
//           setSelectedValues(keysdata?.value)
//         }
//         setDropdownData(formattedData);
//       } 
//     } catch (error) {
//       console.error('Error fetching dropdown data:', error);
//     }
//   };

  // Post data to API
  // const PostItem = async (path, data) => {
  //   try {
  //     console.log("data from postitem:",data);
  //     const res = await apiaxios.post(`${BaseUrl}${path}`, data,
  //       {
  //         headers: { "Content-Type": "application/json" },
  //       }
  //     );
  //     dispatch(refreshTable(1))
  //     return res;
  //   } catch (error) {
  //     console.error('Error posting data:', error);
  //     return error;
  //   }
  // };

  const handleNameClick = (values) => {
    setSelectedValues(values);
  };

  // Handle delete operation
  const handleDelete = async (value) => {
    const data = { name: keys, value };
    const response = await dispatch(deleteDropDown(data));
      await dispatch(getAllDropDowns());
    
  };

  // Handle add operation
  const handleAdd = async () => {
    const data = { name: keys, value: values };

    await dispatch(createDropDown(data));
      setValues(''); // Reset input field
      await dispatch(getAllDropDowns()); // Refresh dropdown data
  };

  return (
    <>
        <div className="flex gap-2 pl-4 pt-4">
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
          <div className={styles.dropdownbody}>
            <div className={styles.tablesContainer}>
              {/* Left Table: Names */}
              <div className={styles.table}>
                {dropdownData.map((item, index) => (
                  <div
                    key={index}
                    className={`${styles.tableRow} ${item.name === keys ? styles.tableRowActive : ''}`}
                    onClick={() => {
                      setKeys(item.name);
                      handleNameClick(item.value);
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </div>

              {/* Right Table: Values */}
              <div className={styles.table}>
                {selectedValues.map((value, index) => (
                  <div key={index} className={styles.tableRow}>
                    <div className={styles.tablecontent}>{value}</div>
                    <button className={styles.btndanger} onClick={() => handleDelete(value)}>
                      Delete
                    </button>
                  </div>
                ))}

                <div className={styles.tableRowinput}>
                  <input className={styles.addinput} type="text" value={values} onChange={(e) => setValues(e.target.value)} placeholder="Enter a new value" />
                  <button className="btn btn-success" onClick={handleAdd}>
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
    </>
  );
};

const Services = () => {
    const [dropdownData, setDropdownData] = useState([]);
    const [selectedValues, setSelectedValues] = useState([]);
    const [mainService, setMainService] = useState('');
    const [subService, setSubService] = useState('');
    const [editingService, setEditingService] = useState(null);



    const fetchMainServices = async () => {
        try {
            const res = await axios.get(`${BaseUrl}subAilments/main-services`);
            if(selectedValues?.main_service){
              let selecteddata = res?.data?.data?.filter(d=>d?.main_service===selectedValues?.main_service)?.[0]
              setSelectedValues(selecteddata)
            }
            setDropdownData(res.data.data);
        } catch (error) {
            console.error('Error fetching main services:', error);
        }
    };

        useEffect(() => {
        fetchMainServices();
    }, []);

    const handleAddMainService = async () => {
        try {
            await axios.post(`${BaseUrl}subAilments/add-main-service`, { main_service: mainService });
            toast.success('Main service added successfully!');
            setMainService('');
            setEditingService(null);
            fetchMainServices();
        } catch (error) {
            console.error('Error adding main service:', error);
        }
    };

    const handleAddSubService = async () => {
        try {
            await axios.post(`${BaseUrl}subAilments/add-sub-service`, {
                main_service: selectedValues.main_service,
                sub_service: subService,
            });
            toast.success('Sub-service added successfully!');
            setSubService('');
            fetchMainServices();
        } catch (error) {
            console.error('Error adding sub-service:', error);
        }
    };

    const handleEditMainService = async () => {
      if (!editingService) return;

      try {
          await axios.put(`${BaseUrl}subAilments/edit-main-service`, {
              old_main_service: editingService.main_service,
              new_main_service: mainService,
          });
          toast.success('Main service updated successfully!');
          setMainService('');
          setEditingService(null);
          fetchMainServices();
      } catch (error) {
          console.error('Error editing main service:', error);
      }
  };


  const handleDeleteMainService = async () => {
    if (!selectedValues.main_service) return;

    try {
        await axios.delete(`${BaseUrl}subAilments/delete-main-service`, {
            data: { main_service: selectedValues.main_service },
        });
        toast.success('Main service and its sub-services deleted successfully!');
        setSelectedValues({});
        fetchMainServices();
    } catch (error) {
        console.error('Error deleting main service:', error);
    }
};

    const handleDeleteSubService = async (subService) => {
        try {
            await axios.post(`${BaseUrl}subAilments/delete-sub-service`, {
                main_service: selectedValues.main_service,
                sub_service: subService,
            });
            toast.success('Sub-service deleted successfully!');
            fetchMainServices();
        } catch (error) {
            console.error('Error deleting sub-service:', error);
        }
    };

    editingService && console.log(editingService.main_service)

    return (
      <div className={styles.dropdownbodytwo}>
          <div className={styles.addContainer}>
            <div className={styles.centeralign}>
              <input
                  type="text"
                  value={mainService}
                  onChange={(e) => setMainService(e.target.value)}
                  placeholder={editingService ? "Edit Main Service" : "Add Main Service"}
                  className={styles.input}
              />
              <button
                  onClick={editingService ? handleEditMainService : handleAddMainService}
                  className='btn btn-success'
              >
                  {editingService ? "Update Main Service" : "Add Main Service"}
              </button>
              </div>
          </div>

          <div className={styles.tablesContainer}>
              <div className={styles.table}>
                  {dropdownData.map((item, index) => (
                      <div
                          key={index}
                          onClick={() => {
                              if (!editingService) {
                                  setSelectedValues(item); 
                                  
                              } else {
                                setEditingService(null)
                                setMainService('')
                              }
                              
                          }}
                          className={`${styles.tableRow} ${
                              selectedValues?.main_service === item.main_service ? styles.tableRowActive : ''
                          }`}
                      >
                          {item.main_service}

                          <div className={styles.gapping}>
                          <button
                              onClick={(e) => {
                                  e.stopPropagation(); // Prevent triggering the selection logic
                                  setEditingService(item);
                                  setMainService(item.main_service);
                                  setSelectedValues(item)
                              }}
                              className={styles.editButton}
                          >
                              Edit
                          </button>
                          <button
                              onClick={(e) => {
                                  e.stopPropagation(); // Prevent triggering the selection logic
                                  handleDeleteMainService(item.id);
                              }}
                              className={styles.deleteButton}
                          >
                              Delete
                          </button>
                          </div>
                      </div>
                  ))}
              </div>

              <div className={styles.table}>
                  {selectedValues?.sub_services?.map((sub, index) => (
                      <div key={index} className={styles.tableRow}>
                          <div className={styles.tablecontent}><span>{sub}</span></div>
                          <button
                              onClick={() => handleDeleteSubService(sub)}
                              className={styles.btndanger}
                          >
                              Delete
                          </button>
                      </div>
                  ))}
                  <div className={styles.tableRowinput}>
                      <input
                          type="text"
                          value={subService}
                          onChange={(e) => setSubService(e.target.value)}
                          placeholder="Add Sub-Service"
                          className={styles.addinput}
                      />
                      <button onClick={handleAddSubService} className="btn btn-success">
                          Add Sub-Service
                      </button>
                  </div>
              </div>
          </div>
      </div>
      
      
  );

};
const DropDownOptions = () => {
  return (
  <div className="flex flex-col">
  <DropDownOption />
  <Services />
  </div>
  )
}


export default DropDownOptions;
