
const express = require("express")
const { RegisterFarmer, FarmerLogin, VerifyFarmerJwt } = require("../FarmersAuth/Auth")
const { isFarmerLoggednIn } = require("../AuthMiddleware/isFarmerLoggedIn")
const { postCrop, getAllCrops, deleteAllCrops, getFarmerCrops } = require("../FarmerController/Crop/Crop")
const uploadCropImage = require("../ImagesMiddleware/UploadCropImage")

const FarmerRoutes = express.Router()
FarmerRoutes.post("/auth/signup", RegisterFarmer)
FarmerRoutes.post("/auth/signin", FarmerLogin)
FarmerRoutes.post("/auth/verify/jwt", VerifyFarmerJwt)






// Cropmodel
FarmerRoutes.post("/add_crop", isFarmerLoggednIn, (req, res, next) => {
    // We add a custom error handler here
    uploadCropImage.single("imageURL")(req, res, (err) => {
        if (err) {
            console.error("MULTER ERROR:", err); // THIS WILL SHOW THE REAL ERROR IN YOUR TERMINAL
            return res.status(400).json({
                message: "Image upload failed",
                error: err.message
            });
        }
        next();
    });
}, postCrop);

FarmerRoutes.get("/crops/all",
    isFarmerLoggednIn,
    getAllCrops)
FarmerRoutes.delete("/crops/delete/all", isFarmerLoggednIn, deleteAllCrops)
FarmerRoutes.get("/crops_added", isFarmerLoggednIn, getFarmerCrops)

module.exports = FarmerRoutes





