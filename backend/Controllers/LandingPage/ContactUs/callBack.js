const { Mongoose, default: mongoose } = require("mongoose");
const { callBack } = require("../../../Models/LandingPageModels/contactUs/callBack");

const createcallback = async (req, res) => {
  try {
    const contact = new callBack(req.body);
    let newcontact = await contact.save();
    return res.status(201).send({ msg: 'callback created successfully.', data: newcontact?._id });
  } catch (error) {


    res.status(400).json({ message: error.message });
  }
}

const getAllcallBacks = async (req, res) => {
  const { page, limit, search = '' } = req.query;
  const pageNum = parseInt(page);
  const pageSize = limit ? parseInt(limit) : 10;
  const skip = (pageNum -1) * pageSize

  const query = {
    $or: [
      { firstname: { $regex: search, $options: "i" } },
      { lastname: { $regex: search, $options: "i" } }
    ]
  };

  try {
    
    const totalCount = await callBack.countDocuments(query);
    const totalPages = Math.ceil(totalCount / pageSize);

    const contactuss = await callBack.find(query).skip(skip).limit(pageSize);
    res.status(200).json({data:contactuss,page:pageNum,totalPages,totalCount});
  } catch (error) {


    console.error(error);
    res.status(500).json({ error: "Error fetching callBack" });
  }
};

const getcallbackById = async (req, res) => {
  const { id } = req.params;
  try {
    const contact = await callBack.findOne({ _id: mongoose.Types.ObjectId(id) });

    if (!contact) {
      return res.status(404).json({ message: "callback not found" });
    }

    res.json(contact);
  } catch (error) {


    res.status(500).json({ message: error.message });
  }
};


const updatecallBackById = async (req, res) => {
  try {
    const contact = await callBack.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!contact) {
      return res.status(404).json({ message: "callback not found" });
    }
    res.json(contact);
  } catch (error) {

    res.status(400).json({ message: error.message });
  }
}

const deletecallbackById = async (req, res) => {
  try {
    const contact = await callBack.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "callback not found" });
    }
    res.json({ message: "callback deleted successfully" });
  } catch (error) {

    res.status(500).json({ message: error.message });
  }
}





module.exports = { createcallback, getAllcallBacks, getcallbackById, updatecallBackById, deletecallbackById }