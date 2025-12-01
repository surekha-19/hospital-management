const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./db");

const patientsRoute = require("./routes/patients");
const doctorsRoute = require("./routes/doctors");
const appointmentsRoute = require("./routes/appointments");
const authRoute = require("./routes/auth");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect DB
connectDB();

// API Routes
app.use("/patients", patientsRoute);
app.use("/doctors", doctorsRoute);
app.use("/appointments", appointmentsRoute);
app.use("/auth", authRoute);

app.listen(5000, () => console.log("Server running on port 5000"));
