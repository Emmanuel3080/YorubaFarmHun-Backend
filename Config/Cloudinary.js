

const cloudinary = require("cloudinary").v2
const dotenv = require("dotenv")
dotenv.config()
cloudinary.config({
    cloud_name: process.env.cloud_Name,
    api_key: process.env.cloudinary_api_key,
    api_secret: process.env.cloudinary_api_secret,
})

module.exports = cloudinary