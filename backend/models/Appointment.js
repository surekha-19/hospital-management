const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: String,
      required: true,
      trim: true
    },
    doctor: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: String,   // You can use Date type too
      required: true,
      trim: true
    },
    time: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("Appointment", AppointmentSchema);
