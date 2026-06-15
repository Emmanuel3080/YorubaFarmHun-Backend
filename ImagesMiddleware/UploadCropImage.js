
const cloudinary = require("../Config/Cloudinary")

const { CloudinaryStorage } = require("multer-storage-cloudinary")
const multer = require("multer")

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "Crop Image",
        allowedFormat: ["jpg", "png", "gif", "jpeg"],
        transformation: [{ width: 500, height: 500 }],
    },
})

const uploadCropImage = multer({ storage })
module.exports = uploadCropImage