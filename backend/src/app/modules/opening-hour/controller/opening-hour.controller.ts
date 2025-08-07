import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { OpeningHourServices } from "../service/opening-hour.service";

// ** get single opening-hour
const getSingleOpeningHour = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await OpeningHourServices.getOpeningHourFromDbById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Opening hour is retrieved successfully",
    data: result,
  });
});

// ** Opening-hour creation
const createOpeningHour = asyncHandler(async (req, res) => {
  const result = await OpeningHourServices.createOpeningHourIntoDB(req.body);

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Opening hour created successfully.",
    data: result,
  });
});

// ** update opening-hour
const updateOpeningHour = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const result = await OpeningHourServices.updateOpeningHourFromDB(
    id,
    req.body,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Opening hour is update successfully",
    data: result,
  });
});

// ** delete opening-hour
const deleteOpeningHour = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await OpeningHourServices.deleteOpeningHourFromDb(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Opening hour is deleted successfully",
    data: result,
  });
});

// ** get all opening-hour
const getAllOpeningHour = asyncHandler(async (req, res) => {
  const query = req.query;
  const result = await OpeningHourServices.getAllOpeningHourFromDb(query);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Opening hour retrieved successfully",
    data: result,
  });
});

export const OpeningHourControllers = {
  createOpeningHour,
  updateOpeningHour,
  getAllOpeningHour,
  deleteOpeningHour,
  getSingleOpeningHour,
};
