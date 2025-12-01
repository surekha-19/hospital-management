const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    disease: {
      type: String,
      required: true,
      trim: true
    },
    doctor: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true } // createdAt, updatedAt
);

module.exports = mongoose.model("Patient", PatientSchema);
