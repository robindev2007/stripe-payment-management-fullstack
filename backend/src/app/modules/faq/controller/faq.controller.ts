import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { FAQServices } from "../service/faq.service";

// ** get single faq
const getSingleFAQ = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await FAQServices.getFAQFromDbById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Faq is retrieved successfully",
    data: result,
  });
});

// ** Faq creation
const createFAQ = asyncHandler(async (req, res) => {
  const result = await FAQServices.createFAQIntoDB(req.body);

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Faq created successfully.",
    data: result,
  });
});

// TODO --> update faq
const updateFAQ = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const result = await FAQServices.updateFAQFromDB(id, req.body);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Faq is update successfully",
    data: result,
  });
});

// TODO --> delete faq
const deleteFAQ = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await FAQServices.deleteFAQFromDb(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Faq is deleted successfully",
    data: null,
  });
});

// TODO --> get all faqs
const getAllFAQ = asyncHandler(async (req, res) => {
  const result = await FAQServices.getAllFAQFromDb();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Faq retrieved successfully",
    data: result,
  });
});

export const FAQControllers = {
  createFAQ,
  updateFAQ,
  getAllFAQ,
  deleteFAQ,
  getSingleFAQ,
};
