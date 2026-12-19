
const Vehicle = require("../models/Vehicle");
const ServiceRecord = require("../models/ServiceRecord");

const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all vehicles belonging to the logged-in user
    const vehicles = await Vehicle.find({ owner: userId }).sort({
      createdAt: -1,
    });

    // Get all service records belonging to the logged-in user
    const serviceRecords = await ServiceRecord.find({
      owner: userId,
    })
      .populate("vehicle", "brand model registrationNumber odometer")
      .sort({ serviceDate: -1 });

    // Calculate total expenses
    const totalExpenses = serviceRecords.reduce(
      (total, record) => total + (Number(record.cost) || 0),
      0
    );

    // Calculate active maintenance reminders
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thirtyDaysLater = new Date(today);
    thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);

    const vehicleMap = new Map(
      vehicles.map((vehicle) => [String(vehicle._id), vehicle])
    );

    const activeReminders = serviceRecords.filter((record) => {
      const vehicle = vehicleMap.get(String(record.vehicle?._id));

      if (!vehicle) return false;

      const dateDue =
        record.nextServiceDate &&
        new Date(record.nextServiceDate) <= thirtyDaysLater;

      const kmDue =
        record.nextServiceOdometer != null &&
        vehicle.odometer >= record.nextServiceOdometer - 1000;

      return dateDue || kmDue;
    }).length;

    // Get latest five service records
    const recentServices = serviceRecords.slice(0, 5);

    // Calculate monthly expenses for the last six months
    const monthlyExpenses = [];

    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      const month = monthDate.getMonth();
      const year = monthDate.getFullYear();

      const amount = serviceRecords
        .filter((record) => {
          const serviceDate = new Date(record.serviceDate);

          return (
            serviceDate.getMonth() === month &&
            serviceDate.getFullYear() === year
          );
        })
        .reduce((total, record) => total + (Number(record.cost) || 0), 0);

      monthlyExpenses.push({
        month: monthDate.toLocaleString("en-IN", { month: "short" }),
        year,
        amount,
      });
    }

    res.status(200).json({
      success: true,
      summary: {
        totalVehicles: vehicles.length,
        totalServiceRecords: serviceRecords.length,
        totalExpenses,
        activeReminders,
      },
      vehicles,
      recentServices,
      monthlyExpenses,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard information.",
    });
  }
};

module.exports = { getDashboard };
