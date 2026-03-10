// server.js
import express from "express";
import cors from "cors";

import patientsroutes from "./routes/patients.js";
import medicinesroutes from "./routes/medicines.js";
import usersroutes from "./routes/users.js";   // <-- ESM import

const app = express();

app.use(cors());
app.use(express.json());

// Routes
// app.use("/api/appointments", appointmentsroutes);
app.use("/api/patients", patientsroutes);
app.use("/api/medicines", medicinesroutes);
app.use("/api/users", usersroutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
