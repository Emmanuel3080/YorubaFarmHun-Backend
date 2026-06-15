

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const FarmerModel = require("../Model/FarmerModel")

const dotenv = require("dotenv")
dotenv.config()


const RegisterFarmer = async (req, res, next) => {
    const { fullName, password, phoneNumber, farmName, farmSizeInHectares } = req.body

    if (!fullName || !password || !phoneNumber || !farmName || !farmSizeInHectares) {
        return res.status(403).json({
            message: "All Fields are Required",
            status: "error"
        })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    try {

        const farmer = await FarmerModel.create({
            fullName,
            phoneNumber,
            farmName,
            farmSizeInHectares,
            password: hashedPassword,
        })


        const farmerInfo = {
            id: farmer?._id,
            name: farmer.fullName,
            phoneNumber: farmer.phoneNumber,
            farmName: farmer.farmName,
            farmSizeInHectares: farmer.farmSizeInHectares,
            farmingMethods: farmer.farmingMethods,
            status: farmer.status,
            createdAt: farmer.createdAt,
            updatedAt: farmer.updatedAt,

        }

        if (!farmer) {
            return res.status(404).json({
                message: "Failed to Register Farmer",
                status: "Error"
            })
        }



        return res.status(201).json({
            message: "Farmer Profile Created Successfully",
            status: "suceess",
            farmerInfo
        })
    } catch (error) {
        console.log(error);
        next(error)

    }
}



const FarmerLogin = async (req, res, next) => {
    const { farmerphoneNumber, password } = req.body;

    if (!farmerphoneNumber || !password) {
        return res.status(403).json({
            message: "Phone number and Password are required",
            status: "error"
        });
    }

    try {
        const farmer = await FarmerModel.findOne({ phoneNumber: farmerphoneNumber }).select("+password");

        if (!farmer) {
            return res.status(404).json({
                message: "Farmer not found. Please sign up first.",
                status: "error"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, farmer?.password)

        if (!isPasswordValid) {
            return res.status(404).json({
                message: "Password Incorrect",
                status: "error"
            });
        }
        const farmerInfo = {
            id: farmer._id,
            firstName: farmer.firstName,
            lastName: farmer.lastName,
            phoneNumber: farmer.phoneNumber,
            farmName: farmer.farmName,
            farmSizeInHectares: farmer.farmSizeInHectares,
            farmingMethods: farmer.farmingMethods,
            status: farmer.status
        };

        const generateToken = await jwt.sign(
            { farmerId: farmer._id, farmerContact: farmer.phoneNumber },
            process.env.jwtSecretKey,
            { expiresIn: process.env.jwtExpiry }
        );

        return res.status(200).json({
            message: "Sign In Successful",
            status: "success",
            farmerInfo,
            accessToken: generateToken
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


const VerifyFarmerJwt = async (req, res, next) => {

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


        return res.status(200).json({
            message: "Token is valid",
            status: "success",
            farmer
        })
    } catch (error) {
        console.log(error);
        next(error)

    }
}
module.exports = {
    RegisterFarmer,
    FarmerLogin,
    VerifyFarmerJwt
}