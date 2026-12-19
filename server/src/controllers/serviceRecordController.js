// E:\Frigga Cloud Company\MileWise\server\src\controllers\serviceRecordController.js


const ServiceRecord = require("../models/ServiceRecord");
const Vehicle = require("../models/Vehicle");
const mongoose = require("mongoose");

const addServiceRecord = async (req, res) => {
  try {
    const { vehicleId } = req.params;
    const {
      serviceDate,
      serviceType,
      description,
      cost,
      odometer,
      nextServiceDate,
      nextServiceOdometer,
    } = req.body;

    if (!serviceDate || !serviceType?.trim() || cost === undefined || odometer === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required service details.",
      });
    }

    const vehicle = await Vehicle.findOne({
      _id: vehicleId,
      owner: req.user._id,
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found.",
      });
    }

    const numericCost = Number(cost);
    const numericOdometer = Number(odometer);

    if (
      !Number.isFinite(numericCost) || numericCost < 0 ||
      !Number.isFinite(numericOdometer) || numericOdometer < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid cost or odometer value.",
      });
    }

    const record = await ServiceRecord.create({
      vehicle: vehicle._id,
      owner: req.user._id,
      serviceDate,
      serviceType: serviceType.trim(),
      description,
      cost: numericCost,
      odometer: numericOdometer,
      nextServiceDate: nextServiceDate || undefined,
      nextServiceOdometer:
        nextServiceOdometer === "" || nextServiceOdometer === undefined
          ? undefined
          : Number(nextServiceOdometer),
    });

    res.status(201).json({
      success: true,
      message: "Service record added successfully.",
      serviceRecord: record,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getServiceRecords = async (req, res) => {
  try {
    const { vehicleId } = req.params;

    const vehicle = await Vehicle.findOne({
      _id: vehicleId,
      owner: req.user._id,
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found.",
      });
    }

    const records = await ServiceRecord.find({
      vehicle: vehicleId,
      owner: req.user._id,
    }).sort({ serviceDate: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      serviceRecords: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch service records.",
    });
  }
};

const getServiceRecordById = async (req, res) => {
  try {
    const record = await ServiceRecord.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Service record not found.",
      });
    }

    res.status(200).json({
      success: true,
      serviceRecord: record,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid service record ID.",
    });
  }
};

const updateServiceRecord = async (req, res) => {
  try {
    const allowedFields = [
      "serviceDate",
      "serviceType",
      "description",
      "cost",
      "odometer",
      "nextServiceDate",
      "nextServiceOdometer",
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

    if (updates.serviceType !== undefined) {
      if (
        typeof updates.serviceType !== "string" ||
        !updates.serviceType.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid service type.",
        });
      }
      updates.serviceType = updates.serviceType.trim();
    }

    for (const field of ["cost", "odometer", "nextServiceOdometer"]) {
      if (updates[field] !== undefined && updates[field] !== "") {
        const value = Number(updates[field]);
        if (!Number.isFinite(value) || value < 0) {
          return res.status(400).json({
            success: false,
            message: `Invalid ${field}.`,
          });
        }
        updates[field] = value;
      }
    }

    const record = await ServiceRecord.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      updates,
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Service record not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service record updated successfully.",
      serviceRecord: record,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Service record not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service record deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid service record ID.",
    });
  }
};

module.exports = {
  addServiceRecord,
  getServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord,
};
