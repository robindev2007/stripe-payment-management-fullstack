import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { ContactUsServices } from "../service/contact-us.service";

// ** get single Contact-us
const getSingleContactUs = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await ContactUsServices.getContactUsFromDbById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Contact-us is retrieved successfully",
    data: result,
  });
});

// ** Contact-us creation
const createContactUs = asyncHandler(async (req, res) => {
  const result = await ContactUsServices.createContactUsIntoDB(req.body);

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Contact-us created successfully.",
    data: result,
  });
});

// // TODO --> update Contact-us
// const updateContactUs = asyncHandler(async (req, res) => {
//   const id = req.params.id;
//   const result = await ContactUsServices.updateContactUsFromDB(id, req.body);

//   sendResponse(res, {
//     statuscode: httpStatus.OK,
//     success: true,
//     message: "Contact-us is update successfully",
//     data: result,
//   });
// });

// TODO --> get all Contact-us
const getAllContactUs = asyncHandler(async (req, res) => {
  const result = await ContactUsServices.getAllContactUsFromDb();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Contact-us retrieved successfully",
    data: result,
  });
});

// TODO --> delete Contact-us
const deleteContactUs = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await ContactUsServices.deleteContactUsFromDb(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Contact-us is deleted successfully",
    data: null,
  });
});

export const ContactUsControllers = {
  createContactUs,
  //updateContactUs,
  getAllContactUs,
  deleteContactUs,
  getSingleContactUs,
};
