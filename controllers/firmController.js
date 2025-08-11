const Firm = require('../models/Firm');
const Vendor = require('../models/Vendor');
const multer = require('multer');

// Storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Destination folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // File name
    }
});

const upload = multer({ storage: storage });

const addFirm = async (req, res) => {
    try {

        const { firmName, area, category, region, offer } = req.body;

        const image = req.file ? req.file.filename : undefined; //It is the standard format for adding images


        const vendor = await Vendor.findById(req.vendorId);

        if (!vendor) {
            res.status(404).json({ error: "Vendor not found" });
        }
        //creating the firm instance
        const firm = new Firm({
            firmName, area, category, region, offer, image, vendor: vendor._id
        })

        //saving the instance 
        const savedFirm = await firm.save();

        vendor.firm.push(savedFirm);

        await vendor.save();
        return res.status(200).json({ message: "Firm added successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json("Internal server error");

    }

}

const deleteFirmById = async (req, res) => {
    try {
        const firmId = req.params.firmId;
        const deletedFirm = await Product.findByIdAndDelete(firmId);
        if (!deletedFirm) {
            return res.status(404).json({ error: "No Firm Found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json("Internal server error");
    }
}


module.exports = { addFirm: [upload.single('image'), addFirm], deleteFirmById }