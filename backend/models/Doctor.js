const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    specialization: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true } // adds createdAt & updatedAt
);

module.exports = mongoose.model("Doctor", DoctorSchema);
