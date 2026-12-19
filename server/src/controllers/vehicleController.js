// E:\Frigga Cloud Company\MileWise\server\src\controllers\vehicleController.js


const Vehicle = require("../models/Vehicle");

const addVehicle = async (req, res) => {
  try {
    const {
      brand,
      model,
      registrationNumber,
      year,
      fuelType,
      odometer,
    } = req.body;

    if (
      !brand?.trim() ||
      !model?.trim() ||
      !registrationNumber?.trim() ||
      year === undefined ||
      !fuelType ||
      odometer === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All vehicle fields are required.",
      });
    }

    const vehicle = await Vehicle.create({
      owner: req.user._id,
      brand,
      model,
      registrationNumber,
      year: Number(year),
      fuelType,
      odometer: Number(odometer),
    });

    return res.status(201).json({
      success: true,
      message: "Vehicle added successfully.",
      vehicle,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Registration number already exists.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Add vehicle error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to add vehicle.",
    });
  }
};

const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch vehicles.",
    });
  }
};

const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found.",
      });
    }

    return res.status(200).json({
      success: true,
      vehicle,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid vehicle ID.",
    });
  }
};

const updateVehicle = async (req, res) => {
  try {
    const allowedFields = [
      "brand",
      "model",
      "registrationNumber",
      "year",
      "fuelType",
      "odometer",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided.",
      });
    }

    if (updates.year !== undefined) {
      updates.year = Number(updates.year);
    }

    if (updates.odometer !== undefined) {
      updates.odometer = Number(updates.odometer);
    }

    const vehicle = await Vehicle.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Vehicle updated successfully.",
      vehicle,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid vehicle ID.",
    });
  }
};

module.exports = {
  addVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
};
