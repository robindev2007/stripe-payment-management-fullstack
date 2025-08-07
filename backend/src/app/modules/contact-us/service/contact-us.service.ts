import { ContactUs } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import {
  contactUsSupportTeamEmailTemplate,
  T_CustomerPayload,
} from "../../../../emails/templates/contact-us-support-res";
import AppError from "../../../../errors/appError";
import { sendEmail } from "../../../../utils/send-mail";
import { ContactUsRepository } from "../repository/contact-us.repository";

// ** Get all ContactUs from db
const getAllContactUsFromDb = async () => {
  return await ContactUsRepository.getAllContactUs();
};

// ** Get ContactUs by the Id
const getContactUsFromDbById = async (id: string) => {
  return await ContactUsRepository.getSingleContactUs(id);
};

// ** Creating a ContactUs
const createContactUsIntoDB = async (payload: ContactUs) => {
  const result = await ContactUsRepository.createContactUs(payload);

  // send mail to the support team

  // TODO --> send mail to the support team
  const customerPayload: T_CustomerPayload = {
    customer_name: `${payload.firstName} ${payload.lastName}`,
    customer_id: "N/A",
    customer_email: payload.email,
    customer_phone: payload.phone,
    message: payload.message,
  };
  const emailStatus = await sendEmail({
    to: payload.email,
    subject: payload.subject,
    html: contactUsSupportTeamEmailTemplate(
      `${payload.firstName} ${payload.lastName}`,
      payload.subject,
      customerPayload,
    ),
  });

  return result;
};

// ** Update ContactUs information
const updateContactUsFromDB = async (
  id: string,
  payload: Partial<ContactUs>,
) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the ContactUs exist
  const contactUs = await ContactUsRepository.getSingleContactUs(id);
  if (!contactUs) {
    throw new AppError(StatusCodes.NOT_FOUND, "ContactUs not found");
  }
  // ** Update the ContactUs
  const updatedFAQ = await ContactUsRepository.updateContactUs(id, payload);

  return updatedFAQ;
};

// ** Delete ContactUs from db
const deleteContactUsFromDb = async (id: string) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the ContactUs exist
  const ContactUs = await ContactUsRepository.getSingleContactUs(id);

  if (!ContactUs) {
    throw new AppError(StatusCodes.NOT_FOUND, "ContactUs not found");
  }
  // ** Delete the ContactUs
  return await ContactUsRepository.deleteContactUsById(id);
};

export const ContactUsServices = {
  createContactUsIntoDB,
  getAllContactUsFromDb,
  updateContactUsFromDB,
  deleteContactUsFromDb,
  getContactUsFromDbById,
};
