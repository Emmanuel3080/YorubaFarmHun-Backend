
const mongoose = require("mongoose")
const FarmerSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },

    phoneNumber: {
        type: String,
        required: true,
        unique: true,
    },
    farmName: {
        type: String,
        required: true
    },

    farmSizeInHectares: Number,

    farmingMethods: {
        type: [String],
        enum: ['Organic', 'Mechanized', 'Hydroponic', 'Traditional', 'Mixed-Cropping', 'Livestock-Integrated'],
        default: ['Traditional']
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Suspended'],
        default: 'Active'
    },
}, {
    timestamps: true    
});

const FarmerModel = mongoose.model("Farmers", FarmerSchema)
module.exports = FarmerModel