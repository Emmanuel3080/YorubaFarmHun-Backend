const CropModel = require("../../Model/CropModel");


const postCrop = async (req, res, next) => {
    const farmerInfo = req.farmer;
    const cropImage = req.file;

    // console.log(farmerInfo);

    // console.log("DEBUG: req.farmer:", req.farmer); // See if middleware passed the object
    // console.log("DEBUG: req.file:", req.file);


    if (!req.farmer) {
        return res.status(401).json({
            message: "Unauthorized: Farmer information missing"
        });
    }





    try {

        if (!cropImage) {
            return res.status(403).json({
                message: "No Crop Image Found",
                status: "error"
            });
        }

        const { cropName, yorubaName, category } = req.body;
        if (!cropName || !yorubaName || !category) {
            return res.status(400).json({
                message: "Missing required crop details",
                status: "error"
            });
        }

        const cropData = {
            ...req.body,
            maturityPeriod: {
                value: Number(req.body['maturityPeriod.value']),
                unit: req.body['maturityPeriod.unit']
            },
            soilType: req.body.soilType,
            addedBy: farmerInfo._id,
            imageURL: cropImage.path
        };

        const crop = await CropModel.create(cropData);

        if (!crop) {
            return res.status(403).json({
                message: "Failed to add Crop",
                status: "error"
            })
        }

        return res.status(201).json({
            message: "Crop Added Successfully",
            status: "success",
            crop
        });
    } catch (error) {
        console.error("Database Error:", error);
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
        next(error);
    }
};






const getAllCrops = async (req, res, next) => {
    try {
        const crops = await CropModel.find().populate("addedBy", "name email");

        if (crops.length === 0) {
            return res.status(404).json({
                message: "No crops found in the database",
                status: "success"
            });
        }

        return res.status(200).json({
            message: "Crops retrieved successfully",
            status: "success",
            count: crops.length,
            data: crops
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
};

const getCropById = async (req, res, next) => {
    const { cropId } = req.params;
    try {
        const crop = await CropModel.findById(cropId).populate("addedBy", "fullName phoneNumber farmName status ");

        if (!crop) {
            return res.status(404).json({
                message: `Crop with ID ${cropId} not found`,
                status: "error"
            });
        }

        return res.status(200).json({
            message: "Crop retrieved successfully",
            status: "success",
            data: crop
        });
    } catch (error) {
        next(error);
    }
};




const updateCrop = async (req, res, next) => {
    try {
        const updatedCrop = await CropModel.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );
        if (!updatedCrop) {
            return res.status(404).json({ message: "Crop not found" });
        }
        return res.status(200).json({
            status: "success",
            crop: updatedCrop
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
};



const deleteCrop = async (req, res, next) => {
    try {
        const crop = await CropModel.findById(req.params.id);
        if (!crop) return res.status(404).json({ message: "Crop not found" });



        await CropModel.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Crop deleted successfully" });
    } catch (error) {
        next(error);
    }
};


const deleteAllCrops = async (req, res, next) => {
    try {
        const crops = await CropModel.deleteMany({})
        if (!crops) {
            return res.status(404).json({
                message: "Unavle to delete all crops"
            });
        }
        return res.status(200).json({
            message: "All Crops deleted successfully from Database"
        });
    } catch (error) {
        next(error);
    }
};




const getFarmerCrops = async (req, res, next) => {
    try {
        const farmerId = req.farmer?._id;

        if (!farmerId) {
            return res.status(400).json({
                message: "Farmer ID is missing from request",
                success: false
            });
        }

        const crops = await CropModel.find({ addedBy: farmerId });

        if (!crops || crops.length === 0) {
            return res.status(404).json({
                message: "No crops have been added yet.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Crops retrieved successfully",
            No_of_Crops_Added: crops.length,
            success: true,
            data: crops
        });

    } catch (error) {
        console.error("Error retrieving farmer crops:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message
        });
    }
};
module.exports = {
    postCrop,
    getAllCrops,
    getCropById,
    deleteAllCrops,
    getFarmerCrops
}