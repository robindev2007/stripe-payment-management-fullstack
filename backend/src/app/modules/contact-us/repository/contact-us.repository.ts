import { ContactUs } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Get user by the Id
const getSingleContactUs = async (id: string) => {
  return prisma.contactUs.findUnique({
    where: {
      id,
    },
  });
};

// ** Get all faq
const getAllContactUs = async () => {
  return prisma.contactUs.findMany({});
};

// ** create faq
const createContactUs = async (payload: ContactUs) => {
  return prisma.contactUs.create({
    data: payload,
  });
};

// ** update faq
const updateContactUs = async (id: string, payload: Partial<ContactUs>) => {
  return prisma.contactUs.update({ where: { id }, data: payload });
};

// ** Get all faq
const deleteContactUsById = async (id: string) => {
  return prisma.contactUs.delete({ where: { id } });
};

export const ContactUsRepository = {
  getSingleContactUs,
  getAllContactUs,
  deleteContactUsById,
  updateContactUs,
  createContactUs,
};
