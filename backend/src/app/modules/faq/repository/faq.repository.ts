import { FAQ } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Get user by the Id
const getSingleFAQ = async (id: string) => {
  return prisma.fAQ.findUnique({
    where: {
      id,
    },
  });
};

// ** Get all faq
const getAllFAQ = async () => {
  return prisma.fAQ.findMany({});
};

// ** create faq
const createFAQ = async (payload: FAQ) => {
  return prisma.fAQ.create({
    data: payload,
  });
};

// ** update faq
const updateFAQ = async (id: string, payload: Partial<FAQ>) => {
  return prisma.fAQ.update({ where: { id }, data: payload });
};

// ** Get all faq
const deleteFAQById = async (id: string) => {
  return prisma.fAQ.delete({ where: { id } });
};

export const FAQRepository = {
  getSingleFAQ,
  getAllFAQ,
  deleteFAQById,
  updateFAQ,
  createFAQ,
};
