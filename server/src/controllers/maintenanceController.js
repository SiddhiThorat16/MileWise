
const Vehicle = require("../models/Vehicle");
const ServiceRecord = require("../models/ServiceRecord");

const getMaintenance = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ owner: req.user._id });

    const maintenanceItems = [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const vehicle of vehicles) {
      const records = await ServiceRecord.find({
        vehicle: vehicle._id,
        owner: req.user._id,
        $or: [
          { nextServiceDate: { $exists: true, $ne: null } },
          { nextServiceOdometer: { $exists: true, $ne: null } },
        ],
      }).sort({ serviceDate: -1 });

      for (const record of records) {
        const hasDate = Boolean(record.nextServiceDate);
        const hasOdometer =
          record.nextServiceOdometer !== undefined &&
          record.nextServiceOdometer !== null;

        const dueDate = hasDate
          ? new Date(record.nextServiceDate)
          : null;

        if (dueDate) {
          dueDate.setHours(0, 0, 0, 0);
        }

        const dateOverdue = dueDate && dueDate < today;
        const odometerOverdue =
          hasOdometer &&
          vehicle.odometer >= record.nextServiceOdometer;

        const dateUpcoming =
          dueDate &&
          dueDate >= today &&
          dueDate <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

        const odometerUpcoming =
          hasOdometer &&
          record.nextServiceOdometer > vehicle.odometer &&
          record.nextServiceOdometer - vehicle.odometer <= 1000;

        let status = "Upcoming";

        if (dateOverdue || odometerOverdue) {
          status = "Overdue";
        } else if (!dateUpcoming && !odometerUpcoming) {
          status = "Scheduled";
        }

        maintenanceItems.push({
          _id: record._id,
          vehicleId: vehicle._id,
          vehicleName: `${vehicle.brand} ${vehicle.model}`,
          registrationNumber: vehicle.registrationNumber,
          currentOdometer: vehicle.odometer,
          serviceType: record.serviceType,
          nextServiceDate: record.nextServiceDate || null,
          nextServiceOdometer: hasOdometer
            ? record.nextServiceOdometer
            : null,
          remainingKilometres: hasOdometer
            ? Math.max(0, record.nextServiceOdometer - vehicle.odometer)
            : null,
          status,
        });
      }
    }

    maintenanceItems.sort((a, b) => {
      const priority = { Overdue: 0, Upcoming: 1, Scheduled: 2 };
      return priority[a.status] - priority[b.status];
    });

    res.status(200).json({
      success: true,
      count: maintenanceItems.length,
      maintenanceItems,
    });
  } catch (error) {
    console.error("Maintenance error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch maintenance information.",
    });
  }
};

module.exports = { getMaintenance };
