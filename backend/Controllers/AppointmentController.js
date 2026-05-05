const { Appointment, appointmentStatusEnum } = require("../Models/AppointmentModel");
const { Customer } = require("../Models/CustomerModel");
const { getDateFormat } = require("../utility");
const moment = require("moment"); 

const createAppointment = async (req, res) => {

  console.log(req.body)

  try {
    const {
      patient,
      doctor,
      date = getDateFormat(),
      bookDate,
      bookTimeSlot,
      status,
      IsOnline,
      selectedRole,
      IsDoctor,
      IsConsultant,
      IsAssistantDoctor,
      selectedBranch
    } = req.body;


    let IsAppointmentExist = await Appointment.find({
      'bookTimeSlot': bookTimeSlot?._id,
      'bookDate': { $regex: `^${String(bookDate)?.slice(0, 10)}` }
    })

    if (IsAppointmentExist.length > 0) {
      return res.status(500).json({ error: "Appointment Is Already Booked" });
    }

    const appointment = new Appointment({
      patient,
      doctor,
      IsOnline,
      date,
      bookDate: String(bookDate).slice(0, 10),
      bookTimeSlot,
      status,
      selectedRole,
      IsDoctor,
      IsConsultant,
      IsAssistantDoctor,
      selectedBranch
    });

    console.log(appointment)

    await appointment.save();
    res.status(201).json('appointment');
  }
  catch (error) {


    console.error(error);
    res.status(500).json({ error: "Appointment creation failed" });
  }
};

const updateAppointmentt = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const updateFields = req.body;

    console.log(updateFields)

    const existingAppointment = await Appointment.findById(appointmentId);
    if (!existingAppointment) return res.status(404).json({ error: 'Appointment not found' });

    if (updateFields.bookDate || updateFields.bookTimeSlot) {
      const newBookDate = updateFields.bookDate || existingAppointment.bookDate;
      const newBookTimeSlot = updateFields.bookTimeSlot || existingAppointment.bookTimeSlot;

      const isTimeSlotAvailable = await Appointment.findOne({
        _id: { $ne: appointmentId },
        'status': { $ne: 'Cancelled' },
        'bookTimeSlot._id': newBookTimeSlot?._id,
        'bookDate': { $regex: `^${String(newBookDate)?.slice(0, 10)}` },
      });

      if (isTimeSlotAvailable) return res.status(400).json({ error: 'Time slot is already booked' });
    }
    Object.keys(updateFields).forEach(field => updateFields[field] !== undefined && (existingAppointment[field] = updateFields[field]));
    await existingAppointment.save();
    res.status(200).json({ message: 'Appointment updated successfully', appointment: existingAppointment });
  } catch (error) {


    console.error(error);
    res.status(500).json({ error: 'Appointment update failed' });
  }
};

const updateAppointment = async (req, res) => {

  console.log(req.body)

  try {
    const {
      patient,
      doctor,
      date = getDateFormat(),
      bookDate,
      bookTimeSlot,
      status,
      IsOnline,
      selectedRole,
      IsDoctor,
      IsConsultant,
      IsAssistantDoctor
    } = req.body;


    let IsAppointmentExist = await Appointment.find({
      'bookTimeSlot': bookTimeSlot?._id,
      'bookDate': { $regex: `^${String(bookDate)?.slice(0, 10)}` }
    })

    if (IsAppointmentExist.length > 0) {
      return res.status(500).json({ error: "Appointment Is Already Booked" });
    }

    const appointment = new Appointment({
      patient,
      doctor,
      IsOnline,
      date,
      bookDate: String(bookDate).slice(0, 10),
      bookTimeSlot,
      status,
      selectedRole,
      IsDoctor,
      IsConsultant,
      IsAssistantDoctor
    });

    await appointment.save();
    res.status(201).json('appointment');
  }
  catch (error) {


    console.error(error);
    res.status(500).json({ error: "Appointment creation failed" });
  }
};



const getAppointment = async (req, res) => {
  const { page = 1, limit = 10, displayType = undefined, patient = undefined, doctorName, cancelled = undefined, date:bookdate=undefined } = req.query;
  const skip = (page - 1) * limit;
  const postQuery = req.accessFilter || {}
  let query = { ...postQuery }

  try {
    if (patient !== 'undefined') {
      query['patient.name'] = { $regex: new RegExp(patient, 'i') };
    }
    if(bookdate && bookdate !== 'undefined') {
      query['bookDate'] = { $regex: `^${String(bookdate).slice(0, 10)}` };
    }
    query['status'] = 'Booked'

    const appointments = await Appointment.find(query).sort({ bookDate: -1 }).skip(skip).limit(limit);
    console.log(appointments)
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to retrieve appointments" });
  }
};

const updateStatusAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { status } = req.body;

    if (!appointmentStatusEnum.includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const appointment = await Appointment.deleteOne({ _id: appointmentId });

    if (appointment.deletedCount === 0) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {


    console.error(error);
    res.status(500).json({ error: "Appointment deletion failed" });
  }
};

const getFilteredAppointment = async (req, res) => {

  try {
    const { startDate, endDate, page, pageSize } = req.query;
    const { search } = req.body;

    const postQuery = req.accessFilter || {}
    const query = { ...postQuery };

    if (search && typeof search === 'object') {
      Object.keys(search).forEach((field) => {
        query[field] = search[field];
      });
    }

    const skip = page ? (parseInt(page) - 1) * (pageSize ? parseInt(pageSize) : 10) : 0;
    const limit = pageSize ? parseInt(pageSize) : 10;

    const appointments = await Appointment.find(query)
      .sort({ bookDate: -1 })
      .skip(skip)
      .limit(limit);

    const prettifiedJSON = JSON.stringify(appointments, null, 2);
    res.status(200).send(prettifiedJSON);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

//update isShown boolean by id
const updateIsShown = async (req, res) => {
  const { appointmentId } = req.params;
  const { isShown } = req.body;

  // console.log(appointmentId, isShown, 'appointmentId, isShown')

  try {
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });

    appointment.IsShown = isShown;
    await appointment.save();
    const bookdate = appointment.bookDate
    const patientId = appointment.patient.id;

    // count all appointments where IsShown is true
    const shownCount = await Appointment.countDocuments({ IsShown: true,  "patient.id": patientId  });
    // console.log(`Total appointments with IsShown true: ${shownCount}`);

    //get patient details from patientId
    const patient = await Customer.findById(patientId);
    // console.log(`Patient Details: ${patient}`);

    if (shownCount === 0) {
      patient.status_of_appointment = "New Patient";
    }
    
    if (shownCount === 1 && isShown ){ 
      patient.status_of_appointment = "Only One Timers";
    }
    
      //get all appointments by patientid and oldest date and newest date difference is more than 90 days and count is 4 or more
      //get all appointments by patientid
    const appointmentList = await Appointment.find({ 'patient.id': patientId });
    //sort by date
    appointmentList.sort((a, b) => a.bookDate - b.bookDate);
      const oldestDate = appointmentList[0].bookDate;
      // console.log(`Oldest appointment date: ${oldestDate}`);
      const newestDate = appointmentList[appointmentList.length - 1].bookDate;
      // console.log(`Newest appointment date: ${newestDate}`);
      const dateDiff = moment(newestDate).diff(moment(oldestDate), 'days');
      // console.log(`Date difference between oldest and newest appointment: ${dateDiff} days`);

    if (appointmentList.length === 1 && isShown === false) {
      patient.status_of_appointment = "Registration + Appointment";
    }


    //newest date is gone by 90 days  from today
    const today = moment();
    const daysSinceLastAppointment = today.diff(moment(oldestDate), 'days');
    if (daysSinceLastAppointment > 90) {
      patient.status_of_appointment = "Left";
    }
    
    let lastSecondDate

    appointmentList.length >=2 && (lastSecondDate = moment(appointmentList[appointmentList.length - 2].bookDate))
    const lastDate = moment(appointmentList[appointmentList.length - 1].bookDate);

    if (appointmentList.length >=2){
    if  (lastDate.diff(lastSecondDate, "days") > 90){
        patient.status_of_appointment = "Renewal Case";
    }}

        if (daysSinceLastAppointment > 180) {
      patient.status_of_appointment = "Lost";
    }

    // console.log(appointmentList.length)
    // console.log(lastDate.diff(lastSecondDate, "days"))

    if (appointmentList.length >=2){
      if  (lastDate.diff(lastSecondDate, "days") > 200){
        patient.status_of_appointment = "Lost Recovery";
    }}

    if(dateDiff>40){
      if(shownCount >=2){
        patient.status_of_appointment = "Active Patient";
      }
    }

    if (shownCount >= 2) {
      if (dateDiff > 90) {
        patient.status_of_appointment = "Intermittent Patient";
      }
    }

    if (shownCount >= 4) {
      if (dateDiff > 90) {
        patient.status_of_appointment = "Regular Patient";
      }
    }

    // console.log("appointment_status",patient.status_of_appointment)

    await patient.save();

    res.status(200).json({ message: 'Appointment visibility updated successfully', appointment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update appointment visibility' });
  }
};

module.exports = { createAppointment, getAppointment, updateStatusAppointment, getFilteredAppointment, updateAppointment, updateIsShown }
