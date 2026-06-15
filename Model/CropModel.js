const mongoose = require("mongoose");

const CropSchema = new mongoose.Schema({
    cropName: {
        type: String,
        required: true,
        index: true // Added index for faster search
    },
    botanicalName: {
        type: String,
        required: true,
    },
    yorubaName: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: {
            values: ["Cash Crop", "Staple", "Vegetable", "Fruit"],
            message: "{VALUE} is not a valid category"
        },
        required: true
    },
    soilType: {
        type: [String], // Changed to Array to allow multiple soil types
        enum: ["Loamy Soil", "Sandy Soil", "Clay Soil"]
    },
    plantingSeason: {
        type: [String], // Array allows for "Rainy", "Dry"
        default: []
    },
    maturityPeriod: {
        value: Number, // Store as a number for better data manipulation
        unit: { type: String, enum: ["days", "months", "years"] }
    },
    economicValue: {
        type: String,
        trim: true
    },
    bestPractices: {
        type: [String], // Keeps it as an array of strings
        default: []
    },
    imageURL: {
        type: String,
        required: true, 
    },
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmers", 
        required: true
    }
}, {
    timestamps: true
});

// Compound index for search optimization
CropSchema.index({ cropName: 1, yorubaName: 1 });

const CropModel = mongoose.model("Crop", CropSchema);
module.exports = CropModel;