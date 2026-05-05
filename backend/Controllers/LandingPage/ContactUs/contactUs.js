const { Mongoose, default: mongoose } = require("mongoose");
const { contactUs } = require("../../../Models/LandingPageModels/contactUs/contactUs");

const createcontactUs = async (req, res) => {
  try {
    const contact = new contactUs(req.body);
    let newcontact = await contact.save();
    return res.status(201).send({ msg: 'contactUs created successfully.', data: newcontact?._id });
  } catch (error) {


    res.status(400).json({ message: error.message });
  }
}

const getAllcontactUs = async (req, res) => {
  const { page, limit, search = '' } = req.query;
  const pageNum = parseInt(page);
  const pageSize = parseInt(limit);
  const skip = (pageNum - 1) * pageSize

  const query = {
    $or: [
      { firstname: { $regex: search, $options: "i" } },
      { lastname: { $regex: search, $options: "i" } }
    ]
  };

  try {
    const totalCount = await contactUs.countDocuments(query);

    const contactuss = await contactUs.find(query).skip(skip).limit(pageSize);
    const totalPages = Math.ceil(totalCount / pageSize);
    console.log(contactuss)
    res.status(200).json({ data:contactuss, page: pageNum, totalPages, totalCount });
  } catch (error) {


    console.error(error);
    res.status(500).json({ error: "Error fetching contactUs" });
  }
};

const getcontactUsById = async (req, res) => {
  const { id } = req.params;
  try {
    const contact = await contactUs.findOne({ _id: mongoose.Types.ObjectId(id) });

    if (!contact) {
      return res.status(404).json({ message: "contactUs not found" });
    }

    res.json(contact);
  } catch (error) {


    res.status(500).json({ message: error.message });
  }
};


const updatecontactUsById = async (req, res) => {
  try {
    const contact = await contactUs.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!contact) {
      return res.status(404).json({ message: "contactUs not found" });
    }
    res.json(contact);
  } catch (error) {


    res.status(400).json({ message: error.message });
  }
}

const deletecontactUsById = async (req, res) => {
  try {
    const contact = await contactUs.findByIdAndDelete(req.params.id);
    console.log(req.params.id)
    if (!contact) {
      return res.status(404).json({ message: "contactUs not found" });
    }
    res.json({ message: "contactUs deleted successfully" });
  } catch (error) {


    res.status(500).json({ message: error.message });
  }
}


const getSinglecontactUs = async (req, res) => {
  try {
    const contactUsId = req.params.id;
    const customer = await contactUs.findById(new mongoose.Types.ObjectId(contactUsId));
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    return res.status(200).json(customer);
  } catch (error) {


    console.log(error)
    return res.status(500).json({ error: 'An error occurred while fetching the customer' });
  }
};



module.exports = { createcontactUs, getAllcontactUs, getcontactUsById, updatecontactUsById, deletecontactUsById }