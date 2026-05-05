import React, { useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import InventoryTable from './InventoryTable';
import MedicineInventoryForm from './MedicineForm';
import { useDispatch, useSelector } from 'react-redux';
import { setClinicProfile } from '../../Redux/AdminReducer/action';

const InventoryPanel = () => {
  const { section, inventory_item_id } = useParams();
  const clinicProfile = useSelector((state) => state?.AdminReducer.clinicProfile);
  const dispatch = useDispatch();

    useEffect(() => {
      dispatch(setClinicProfile());
    }, []);

  return (
    <div className="m-3 rounded-md bg-slate-100 px-8 w-full min-h-[100vh] h-fit py-8">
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
      <div className="main-navigation-switch">
        <div className="employee-navigation flex gap-4 bg-blue-100 w-fit rounded-lg">
          <NavLink to="/main/inventory/inventory/addNew" className={({ isActive }) => (isActive ? 'bg-blue-300 rounded-lg' : 'text-black rounded-lg')} activeClassName="active-link">
            <h4 className="py-2 px-4 rounded-md">Inventory</h4>
          </NavLink>

          <NavLink to="/main/inventory/Distributors" className={({ isActive }) => (isActive ? 'bg-blue-300 rounded-lg' : 'text-black rounded-lg')} activeClassName="active-link">
            <h4 className="py-2 px-4 rounded-md">Distributors</h4>
          </NavLink>

          <NavLink to="/main/inventory/Order" className={({ isActive }) => (isActive ? 'bg-blue-300 rounded-lg' : 'text-black rounded-lg')} activeClassName="active-link">
            <h4 className="py-2 px-4 rounded-md">Orders</h4>
          </NavLink>

          <NavLink to="/main/inventory/Returns" className={({ isActive }) => (isActive ? 'bg-blue-300 rounded-lg' : 'text-black rounded-lg')} activeClassName="active-link">
            <h4 className="py-2 px-4 rounded-md">Returns</h4>
          </NavLink>

          <NavLink to="/main/inventory/medicines" className={({ isActive }) => (isActive ? 'bg-blue-300 rounded-lg' : 'text-black rounded-lg')} activeClassName="active-link">
            <h4 className="py-2 px-4 rounded-md">Medicines</h4>
          </NavLink>
        </div>

        <div className="min-h-[100vh] mt-4 rounded-lg">

          {inventory_item_id !== undefined && section === 'inventory' && <MedicineInventoryForm />}
          <InventoryTable listType={section} />
        </div>
      </div>
    </div>
  );
};

export default InventoryPanel;
