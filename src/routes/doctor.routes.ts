import { Router } from "express";

const router = Router();

interface Doctor {
    id: number;
    name: string;
    specialization: string;
    experience: number;
}

const doctors: Doctor[] = [];

router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Doctors retrieved successfully",
        doctors
    });
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const doctor = doctors.find((d) => d.id === id);

    if (!doctor) {
        return res.status(404).json({
            success: false,
            message: "Doctor not found"
        });
    }

    res.json({
        success: true,
        doctor
    });
});

router.post("/", (req, res) => {
    const { name, specialization, experience } = req.body;

    if (!name || !specialization || experience === undefined) {
        return res.status(400).json({
            success: false,
            message: "All doctor details are required"
        });
    }

    const newDoctor: Doctor = {
        id: doctors.length + 1,
        name,
        specialization,
        experience: Number(experience)
    };

    doctors.push(newDoctor);

    res.status(201).json({
        success: true,
        message: "Doctor added successfully",
        doctor: newDoctor
    });
});

router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const doctor = doctors.find((d) => d.id === id);

    if (!doctor) {
        return res.status(404).json({
            success: false,
            message: "Doctor not found"
        });
    }

    const { name, specialization, experience } = req.body;

    if (name !== undefined) doctor.name = name;
    if (specialization !== undefined) doctor.specialization = specialization;
    if (experience !== undefined) doctor.experience = Number(experience);

    res.json({
        success: true,
        message: "Doctor updated successfully",
        doctor
    });
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const doctorIndex = doctors.findIndex((d) => d.id === id);

    if (doctorIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Doctor not found"
        });
    }

    const deletedDoctor = doctors.splice(doctorIndex, 1)[0];

    res.json({
        success: true,
        message: "Doctor deleted successfully",
        doctor: deletedDoctor
    });
});

export default router;