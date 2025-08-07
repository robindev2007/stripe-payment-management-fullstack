import { Career } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Check if a career exists in the database
const checkCareerExists = async (jobId: string) => {
  return await prisma.career.findUnique({
    where: {
      id: jobId,
    },
  });
};

// ** Add a new career into the database
const addNewCareerIntoDB = async (payload: Career) => {
  const newCareer = await prisma.career.create({
    data: payload,
  });
  return newCareer;
};
// ** Get all careers from the database
const getAllCareersFromDB = async () => {
  const allCareers = await prisma.career.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return allCareers;
};

// ** Update a career in the database
const updateCareer = async (jobId: string, payload: Career) => {
  const updatedCareer = await prisma.career.update({
    where: {
      id: jobId,
    },
    data: payload,
  });
  return updatedCareer;
};

// ** Delete a career from the database
const deleteCareerFromDB = async (jobId: string) => {
  const deletedCareer = await prisma.career.delete({
    where: {
      id: jobId,
    },
  });
  return deletedCareer;
};

export const CareerRepository = {
  checkCareerExists,
  addNewCareerIntoDB,
  getAllCareersFromDB,
  deleteCareerFromDB,
  updateCareer,
};
