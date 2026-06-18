

const express = require("express")
const { getAllCrops, getCropById } = require("../FarmerController/Crop/Crop")


const userRoute = express.Router()


userRoute.get("/crops/all", getAllCrops)
userRoute.get("/crop/:cropId", getCropById)




module.exports = userRoute

