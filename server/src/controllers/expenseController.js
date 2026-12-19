const Vehicle = require("../models/Vehicle");
const ServiceRecord = require("../models/ServiceRecord");

const getExpenseSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get only the logged-in user's vehicles.
    const vehicles = await Vehicle.find({ owner: userId }).sort({
      createdAt: -1,
    });

    // Get only the logged-in user's service records.
    const serviceRecords = await ServiceRecord.find({ owner: userId })
      .populate("vehicle", "brand model registrationNumber")
      .sort({ serviceDate: -1 });

    const totalExpenses = serviceRecords.reduce(
      (total, record) => total + Number(record.cost || 0),
      0
    );

    // Prepare monthly expenses for the last 6 months.
    const today = new Date();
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
        .reduce((total, record) => total + Number(record.cost || 0), 0);

      monthlyExpenses.push({
        month: monthDate.toLocaleString("en-IN", { month: "short" }),
        year,
        label: monthDate.toLocaleString("en-IN", {
          month: "short",
          year: "2-digit",
        }),
        amount,
      });
    }

    // Prepare total expenses for each vehicle.
    const vehicleExpenseMap = new Map();

    vehicles.forEach((vehicle) => {
      vehicleExpenseMap.set(String(vehicle._id), {
        vehicleId: vehicle._id,
        vehicleName: `${vehicle.brand} ${vehicle.model}`,
        registrationNumber: vehicle.registrationNumber,
        totalExpense: 0,
        serviceCount: 0,
      });
    });

    serviceRecords.forEach((record) => {
      if (!record.vehicle) return;

      const vehicleId = String(record.vehicle._id);
      const existing = vehicleExpenseMap.get(vehicleId);

      if (existing) {
        existing.totalExpense += Number(record.cost || 0);
        existing.serviceCount += 1;
      }
    });

    const vehicleExpenses = Array.from(vehicleExpenseMap.values()).sort(
      (a, b) => b.totalExpense - a.totalExpense
    );

    return res.status(200).json({
      success: true,
      summary: {
        totalExpenses,
        totalVehicles: vehicles.length,
        totalServiceRecords: serviceRecords.length,
      },
      monthlyExpenses,
      vehicleExpenses,
    });
  } catch (error) {
    console.error("Expense summary error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load expense summary.",
    });
  }
};

module.exports = { getExpenseSummary };