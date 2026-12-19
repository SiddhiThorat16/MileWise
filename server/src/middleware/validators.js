
const { body, param } = require("express-validator");

const vehicleValidation = [
  body("brand")
    .trim()
    .notEmpty()
    .withMessage("Vehicle brand is required.")
    .isLength({ max: 50 })
    .withMessage("Brand cannot exceed 50 characters."),

  body("model")
    .trim()
    .notEmpty()
    .withMessage("Vehicle model is required.")
    .isLength({ max: 50 })
    .withMessage("Model cannot exceed 50 characters."),

  body("registrationNumber")
    .trim()
    .notEmpty()
    .withMessage("Registration number is required.")
    .isLength({ max: 20 })
    .withMessage("Registration number is too long."),

  body("year")
    .isInt({ min: 1950, max: new Date().getFullYear() + 1 })
    .withMessage("Please enter a valid vehicle year."),

  body("fuelType")
    .isIn(["Petrol", "Diesel", "CNG", "Electric", "Hybrid"])
    .withMessage("Please select a valid fuel type."),

  body("odometer")
    .isFloat({ min: 0 })
    .withMessage("Odometer must be zero or greater."),
];

const serviceRecordValidation = [
  body("serviceDate")
    .notEmpty()
    .withMessage("Service date is required.")
    .isISO8601()
    .withMessage("Please enter a valid service date."),

  body("serviceType")
    .trim()
    .notEmpty()
    .withMessage("Service type is required.")
    .isLength({ max: 100 })
    .withMessage("Service type cannot exceed 100 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters."),

  body("cost")
    .isFloat({ min: 0 })
    .withMessage("Cost must be zero or greater."),

  body("odometer")
    .isFloat({ min: 0 })
    .withMessage("Odometer must be zero or greater."),

  body("nextServiceDate")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Please enter a valid next service date."),

  body("nextServiceOdometer")
    .optional({ values: "falsy" })
    .isFloat({ min: 0 })
    .withMessage("Next service odometer must be zero or greater."),
];

const mongoIdValidation = [
  param("id").isMongoId().withMessage("Invalid record ID."),
];

const vehicleIdValidation = [
  param("vehicleId").isMongoId().withMessage("Invalid vehicle ID."),
];

module.exports = {
  vehicleValidation,
  serviceRecordValidation,
  mongoIdValidation,
  vehicleIdValidation,
};
