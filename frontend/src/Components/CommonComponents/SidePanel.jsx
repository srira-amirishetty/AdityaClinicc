import React, { useEffect, useState } from 'react';
import { Link, NavLink, useMatches } from 'react-router-dom';
import { AiFillAccountBook, AiFillDashboard, AiOutlineHome, AiOutlineInfoCircle, AiOutlineMail, AiTwotoneDashboard } from 'react-icons/ai';
import { FaEnvelope ,FaQuestionCircle,FaQuoteLeft,FaCommentAlt,FaBeer,FaChevronDown,FaMoneyBillAlt,FaStethoscope,FaBlog, FaFileAlt } from 'react-icons/fa';
import { MdArrowBack,MdAccessibility,MdNature,MdCallMissedOutgoing,MdInventory, MdOutlineDescription } from 'react-icons/md';
import AdminDashboard from '../../Routes/AdminRoutes/AdminDashboard';
import { GrContact, GrContactInfo, GrDashboard, GrLogout, GrPowerReset, GrUserWorker } from 'react-icons/gr';
import { IoLogOut } from 'react-icons/io5';
import { GiChest, GiDoctorFace, GiHelp, GiLetterBomb, GiMenhir, GiNotebook, GiPerson, GiPersonInBed, GiProgression, GiSergeant } from 'react-icons/gi';
import { BsPerson, BsPersonCircle, BsPersonDash, BsPersonFill, BsPersonFillGear } from 'react-icons/bs';
import { IoMdLogOut } from 'react-icons/io';
import { useSelector } from 'react-redux';
import ResetPasswordPopup from '../../Routes/AdminRoutes/ResetPassword';
import ContactUsPopup from '../../Routes/AdminRoutes/ContactUsEmail';
import { FaHammer, FaPaperPlane } from 'react-icons/fa';
import axios from 'axios';
import { END_POINT, getJwtToken } from '../../Redux/AdminReducer/action';
import { toast } from 'react-toastify';

const SidePanel = () => {
  const [isCollapsed, setCollapsed] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [isResetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [popupContactUs, setPopupContactUs] = useState(false);
  let loggedInUser = useSelector((state) => state.AuthReducer.userLogindata.data);
  const [profileName,setProfileName] = useState('')
  const toggleCollapse = () => {
    setCollapsed(!isCollapsed);
    setCurrentPath(window.location.pathname);
  };

  const fetchSingleItem = async (id) => {
  try {
    const result = await axios.get(`${END_POINT}/clinic-profile/`, {
      headers: {
        Authorization: getJwtToken(),
      },
    });
    return result;
  } catch (error) {
    toast.error(error?.response?.data || "Something went wrong");
    console.log(error);

    toast.error("Something went wrong while fetching data");
  }
};


  useEffect(() => {
      fetchSingleItem().then((e) => {
        setProfileName(e?.data.data?.DoctorName);
      });
    
  }, []);


  const links = [
    { id: 1, text: 'Dashboard', to: '/dashboard', icon: <AiTwotoneDashboard className='h-8 w-6 ' /> },
    { id: 2, text: 'Appointments', to: '/appointment/list', icon: <GiNotebook className='h-6 w-6'/> },
    { id: 5,  text: 'Patient', to: '/patients', icon: <GiPersonInBed className='h-6 w-6'/> },
    { id: 9,  text: 'Income & Expenses', to: '/income_expenses', icon: <AiFillAccountBook className='h-6 w-6'/> },
    { id: 10,  text: 'Inventory', to: '/main/inventory/inventory/addNew', icon: <GiChest className='h-6 w-6'/> },
    { id: 11, text: 'Alternative Therapies', to: '/AlternativeTherapies', icon: <FaStethoscope className='h-6 w-6'/> },

    { id: 3, group: "Staff", text: 'Doctors', to: '/doctors', icon: <BsPersonFill className='h-6 w-6'/> },
    { id: 4, group: "Staff", text: 'Assistant Doctor', to: '/assistantDoctor', icon: <BsPersonDash className='h-6 w-6'/> },
    { id: 6, group: "Staff", text: 'Receptionist', to: '/receptionist', icon: <BsPerson className='h-6 w-6'/> },
    { id: 7, group: "Staff", text: 'Consultant', to: '/consultant', icon: <BsPersonCircle className='h-6 w-6'/> },

    { id: 12, group:"Interactions", text: 'Feedback', to: '/feedback', icon: <FaPaperPlane className='h-6 w-6'/> },    
    { id: 8,  group: 'Interactions', text: 'Enquiry', to: '/enquiry', icon: <GrContact className='h-6 w-6'/> },
    { id: 16, group: 'Interactions', text: 'Contact Us', to: '/ContactUs', icon: <FaEnvelope className='h-6 w-6' />   },
    { id: 17, group: 'Interactions', text: 'Call Back', to: '/CallBack', icon: <MdCallMissedOutgoing className='h-6 w-6' />   },
    { id: 18, group: 'Interactions', text: 'Did Not Find Your Questions', to: '/Questions', icon: <FaQuestionCircle className='h-6 w-6' />   },
    { id: 19, group: 'Interactions', text: 'Testimonials', to: '/Testimonials', icon: <FaQuoteLeft className='h-6 w-6' />   },
    { id: 20, group: 'Interactions', text: 'Shared Thoughts', to: '/SharedThoughts', icon: <FaCommentAlt className='h-6 w-6' />   },
    { id: 21, group: 'Interactions', text: 'Enrolled In Health Packages', to: '/EnrolledInHealthPackages', icon: <MdAccessibility className='h-6 w-6' />   },
    { id: 22, group: 'Interactions', text: 'Calm Your Ailment Naturally', to: '/CalmYourEczemaNaturally', icon: <MdNature  className='h-6 w-6' />   },
    { id: 23, group: 'Interactions', text: 'Book Alternative Therapies', to: '/BookAlternativeTherapies', icon: <GiProgression className='h-6 w-6' />   },

    { id: 14, group: "Service", text: 'Profile', to: '/clinic-profile', icon: <BsPersonFillGear className='h-6 w-6'/> },
    { id: 30, group: "Service", text: 'User', to: '/login-profile', icon: <BsPersonFillGear className='h-6 w-6'/> },
    { id: 15, group: "Service", text: 'Graphs', to: '/graphs', icon: <BsPersonFillGear className='h-6 w-6'/> },
    { id:24,  group: "Service", text: 'Drop Downs', to:'/DropDowns', icon:<FaChevronDown className='h-6 w-6'/>},
    { id: 13, group: "Service", text: 'Bids', to: '/bids', icon: <FaHammer className='h-6 w-6'/> },
    { id: 25, group: "Service", text: 'Blogs', to: '/blogs', icon: <FaBlog className='h-6 w-6'/> },
    { id: 26, group: "Service", text: 'Case Studies', to: '/caseStudies', icon: <FaFileAlt className='h-6 w-6'/> },
    { id: 27, group: "Service", text: 'Online Forms', to: '/onlineForms', icon: <MdOutlineDescription className='h-6 w-6'/> },

    { id: 28, group: "Landing Pages", text: 'Online Forms', to: '/onlineForms', icon: <MdOutlineDescription className='h-6 w-6'/> },

    { id: 29, group: "Compliance Documents", text: 'Online Forms', to: '/onlineForms', icon: <MdOutlineDescription className='h-6 w-6'/> },









  ];

  return (
    <div className={`bg-slate-100 SidePanel border border-slate-300 ms-3 mt-3 h-[100vh] overflow-y-scroll text-black transition-all ps-1 duration-300 ${isCollapsed ? 'w-14' : 'w-56'} overflow-hidden flex flex-col items-center shadow-md rounded`}>
      <button onClick={toggleCollapse} className="p-2">
        {isCollapsed ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        ) : (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        )}
      </button>
      <div className="flex justify-center items-center pb-2">
                {/* <BsPerson className="h-12 w-12" /> */}
                <div className="flex flex-col">
                  {profileName && (<h4 className="font-semibold text-md leading-6 capitalize">{profileName.slice(0, 30)}</h4>)}
                  {/* <span className="bg-blue-800 text-white text-xs font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-white">{loggedInUser?.role}</span> */}
                </div>
      </div>
      <ul className={`${isCollapsed && 'flex flex-col'} flex flex-col gap-3`}>
        {Object.entries(
          links.reduce((groups, link) => {
            if (!link.group) {
              groups['Ungrouped'] = groups['Ungrouped'] || [];
              groups['Ungrouped'].push(link);
            } else {
              groups[link.group] = groups[link.group] || [];
              groups[link.group].push(link);
            }
            return groups;
          }, {})
        ).map(([group, groupLinks]) => (
          <li key={group} className="w-full">
            {group === 'Ungrouped' ? (
              groupLinks.map((link) => (
                <div key={link.id} className="flex items-center rounded-md w-100">
                  <NavLink to={link.to} className={({ isActive, isPending }) => (isPending ? 'pending w-100' : isActive ? 'bg-blue-300 rounded-md w-full' : 'w-full')}>
                    <div className="flex items-center p-2 rounded-md text-gray-800">
                      {link.icon}
                      {!isCollapsed && <span className="ml-3">{link.text}</span>}
                    </div>
                  </NavLink>
                </div>
              ))
            ) : (
              <details className="group">
                <summary className="flex items-center justify-between p-2 cursor-pointer bg-gray-200 rounded-md">
                  <span className="font-semibold">{group}</span>
                  <span className="group-open:rotate-180 transition-transform">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </span>
                </summary>
                <ul className="pl-4 mt-2 space-y-2">
                  {groupLinks.map((link) => (
                    <li key={link.id} className="flex items-center rounded-md w-100">
                      <NavLink to={link.to} className={({ isActive, isPending }) => (isPending ? 'pending w-100' : isActive ? 'bg-blue-300 rounded-md w-full' : 'w-full')}>
                        <div className="flex items-center p-2 rounded-md text-gray-800">
                          {link.icon}
                          {!isCollapsed && <span className="ml-3">{link.text}</span>}
                        </div>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
        {!isCollapsed && (
          <li className="flex items-center rounded-md w-100 mt-10 mx-3 mb-5">
            <div className="ProfileName flex flex-col gap-2">
              
              <button
                onClick={(e) => {
                  window.localStorage.clear();
                  window.location.reload();
                }}
                className="p-1 flex items-center px-2 rounded-md text-white font-bold bg-blue-800" 
              >
                <IoMdLogOut />
                {!isCollapsed && <span className="ml-3">Logout</span>}
              </button>
              {/* <button onClick={(e) => setResetPasswordOpen(true)} className="p-1 flex items-center px-2 rounded-md text-black bg-blue-300 font-semibold">
                <GrPowerReset className="text-white" />
                {!isCollapsed && <span className="ml-3">Reset Password</span>}
              </button> */}
              {/* <button onClick={(e) => setPopupContactUs(true)} className="p-1 flex items-center px-2 rounded-md text-black bg-yellow-300 font-bold">
                <GrContactInfo className="text-white" />
                {!isCollapsed && <span className="ml-3">Contact Us</span>}
              </button> */}
            </div>
          </li>
        )}
      </ul>
      <ResetPasswordPopup isOpen={isResetPasswordOpen} onClose={() => setResetPasswordOpen(false)} />
      <ContactUsPopup isOpen={popupContactUs} onClose={() => setPopupContactUs(false)} />
    </div>
  );
};

export default SidePanel;
