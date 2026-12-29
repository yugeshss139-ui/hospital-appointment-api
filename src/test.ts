import { prisma } from "./lib/prisma.js";
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients.js";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors.js";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments.js";

async function main() {
  const unique = Date.now();

  const patient = await createPatient({
    name: "Test Patient",
    email: `patient${unique}@example.com`,
    phone: "9876543210",
  });
  console.log("Patient created:", patient.id);

  console.log("Patient fetched:", await getPatient(patient.id));
  console.log("Patient search:", await searchPatients("Test Patient"));

  await updatePatientPhone(patient.id, "9999999999");
  console.log("Patient phone updated");

  const doctor = await createDoctor({
    name: "Dr. Test",
    specialty: "Cardiology",
    email: `doctor${unique}@example.com`,
  });
  console.log("Doctor created:", doctor.id);

  console.log("Doctor fetched:", await getDoctor(doctor.id));
  console.log(
    "Doctors by specialty:",
    await listDoctorsBySpecialty("Cardiology"),
  );

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date(Date.now() + 86400000),
    notes: "Test appointment",
  });
  console.log("Appointment booked:", appointment.id);

  console.log(
    "Full appointment:",
    await getAppointmentFull(appointment.id),
  );

  console.log(
    "Upcoming appointments:",
    await getDoctorUpcomingAppointments(doctor.id),
  );

  try {
    await deleteDoctor(doctor.id);
  } catch (error) {
    console.log("Doctor deletion restricted:", (error as Error).message);
  }

  await setAppointmentStatus(appointment.id, "completed");
  console.log("Appointment status updated");

  await cancelAllPatientAppointments(patient.id);
  console.log("Scheduled appointments cancelled");

  await deleteAppointment(appointment.id);
  console.log("Appointment deleted");

  await deleteDoctor(doctor.id);
  console.log("Doctor deleted");

  await deletePatient(patient.id);
  console.log("Patient deleted");

  console.log("ALL TESTS COMPLETED SUCCESSFULLY");
}

main()
  .catch((error) => {
    console.error("TEST FAILED:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });