import express from "express";
import healthRoutes from "./routes/health.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/doctors", doctorRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Hospital Appointment API is running!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
