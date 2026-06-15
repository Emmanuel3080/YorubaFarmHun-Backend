const jwt = require("jsonwebtoken")

const dotenv = require("dotenv");
const FarmerModel = require("../Model/FarmerModel");
dotenv.config()

const isFarmerLoggednIn = async (req, res, next) => {

    let token;
    try {
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1]
        }


        if (!token) {
            return res.status(400).json({
                message: "Unauthorized, Token not Provided",
                status: "error"
            })
        }


        const { farmerId } = await jwt.verify(token, process.env.jwtSecretKey)


        const farmer = await FarmerModel.findById(farmerId)
        
        if (!farmer) {
            return res.status(404).json({ message: "Farmer not found", status: "error" });
        }

        req.farmer = farmer


        next()
    } catch (error) {
        console.log(error);
        next(error)
    }
}


module.exports = {
    isFarmerLoggednIn
}

