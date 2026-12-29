import { prisma } from "./lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

export async function createDoctor(data: {
  name: string;
  specialty: string;
  email: string;
}) {
  return prisma.doctor.create({ data });
}

export async function getDoctor(id: number) {
  return prisma.doctor.findUnique({ where: { id } });
}

export async function listDoctorsBySpecialty(specialty: string) {
  return prisma.doctor.findMany({
    where: { specialty: { contains: specialty, mode: "insensitive" } },
  });
}

export async function deleteDoctor(id: number) {
  try {
    return await prisma.doctor.delete({ where: { id } });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2003"
    ) {
      throw new Error(
        "Cannot delete this doctor because appointments are linked to them."
      );
    }
    throw error;
  }
}