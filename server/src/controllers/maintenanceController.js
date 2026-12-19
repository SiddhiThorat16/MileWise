
const Vehicle = require("../models/Vehicle");
const ServiceRecord = require("../models/ServiceRecord");

const getMaintenanceOverview = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ owner: req.user._id });

    const vehicleIds = vehicles.map((vehicle) => vehicle._id);

    const records = await ServiceRecord.find({
      owner: req.user._id,
      vehicle: { $in: vehicleIds },
      $or: [
        { nextServiceDate: { $exists: true, $ne: null } },
        { nextServiceOdometer: { $exists: true, $ne: null } },
      ],
    }).populate("vehicle", "brand model registrationNumber odometer");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const maintenance = records.map((record) => {
      const dueDate = record.nextServiceDate
        ? new Date(record.nextServiceDate)
        : null;

      if (dueDate) dueDate.setHours(0, 0, 0, 0);

      const dateOverdue = dueDate && dueDate < today;

      const kmOverdue =
        record.nextServiceOdometer !== undefined &&
        record.vehicle &&
        record.vehicle.odometer >= record.nextServiceOdometer;

      let status = "Upcoming";

      if (dateOverdue || kmOverdue) {
        status = "Overdue";
      }

      return {
        _id: record._id,
        serviceType: record.serviceType,
        nextServiceDate: record.nextServiceDate,
        nextServiceOdometer: record.nextServiceOdometer,
        vehicle: record.vehicle,
        status,
      };
    });

    res.status(200).json({
      success: true,
      count: maintenance.length,
      maintenance,
    });
  } catch (error) {
    console.error("Maintenance error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch maintenance overview.",
    });
  }
};

module.exports = { getMaintenanceOverview };
