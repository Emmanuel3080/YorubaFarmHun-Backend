

const express = require("express")
const { getAllCrops } = require("../FarmerController/Crop/Crop")


const userRoute = express.Router()


userRoute.get("/crops/all", getAllCrops)





module.exports = userRoute

