const { Mongoose, default: mongoose } = require("mongoose");
const { submitYourTestimonial } = require("../../../Models/LandingPageModels/contactUs/SubmitYourTestimonial");

const create = async (req, res) => {
  try {
    const contact = new submitYourTestimonial(req.body);
    let newcontact = await contact.save();
    return res.status(201).send({ msg: 'testimonials created successfully.', data: newcontact?._id });
  } catch (error) {

    res.status(400).json({ message: error.message });
  }
}

const getAll = async (req, res) => {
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
    const totalCount = await submitYourTestimonial.countDocuments(query);
    const totalPages = Math.ceil(totalCount / pageSize);

    const contactuss = await submitYourTestimonial.find(query).skip(skip).limit(pageSize);
    res.status(200).json({data:contactuss,page:pageNum,totalPages,totalCount});
  } catch (error) {

    console.error(error);
    res.status(500).json({ error: "Error fetching items" });
  }
};

const getById = async (req, res) => {
  const { id } = req.params;
  try {
    const contact = await submitYourTestimonial.findOne({ _id: mongoose.Types.ObjectId(id) });

    if (!contact) {
      return res.status(404).json({ message: "item not found" });
    }

    res.json(contact);
  } catch (error) {

    res.status(500).json({ message: error.message });
  }
};


const updateById = async (req, res) => {
  try {
    const contact = await submitYourTestimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!contact) {
      return res.status(404).json({ message: "item not found" });
    }
    res.json(contact);
  } catch (error) {


    res.status(400).json({ message: error.message });
  }
}

const deleteById = async (req, res) => {
  try {
    const contact = await submitYourTestimonial.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "testimonial not found" });
    }
    res.json({ message: "testimonial deleted successfully" });
  } catch (error) {


    res.status(500).json({ message: error.message });
  }
}


module.exports = { create, getAll, getById, updateById, deleteById }