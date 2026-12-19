
const Vehicle = require("../models/Vehicle");
const ServiceRecord = require("../models/ServiceRecord");

const getDashboard = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ owner: req.user._id });

    const records = await ServiceRecord.find({
      owner: req.user._id,
    })
      .populate("vehicle", "brand model registrationNumber")
      .sort({ serviceDate: -1 });

    const totalExpenses = records.reduce(
      (total, record) => total + record.cost,
      0
    );

    const recentServices = records.slice(0, 5);

    res.status(200).json({
      success: true,
      summary: {
        totalVehicles: vehicles.length,
        totalServiceRecords: records.length,
        totalExpenses,
      },
      vehicles,
      recentServices,
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to load dashboard.",
    });
  }
};

module.exports = { getDashboard };
