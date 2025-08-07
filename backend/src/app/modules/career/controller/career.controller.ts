import { StatusCodes } from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { CareerServices } from "../service/career.service";

// ** get all careers
const getAllCareers = asyncHandler(async (req, res) => {
  const result = await CareerServices.getAllCareers();

  sendResponse(res, {
    statuscode: StatusCodes.OK,
    success: true,
    message: "Careers retrieved successfully",
    data: result,
  });
});

// ** create a new career
const addNewCareer = asyncHandler(async (req, res) => {
  const body = req.body;
  const file = req.file as Express.Multer.File;
  const result = await CareerServices.addNewCareer(body, file);

  sendResponse(res, {
    statuscode: StatusCodes.CREATED,
    success: true,
    message: "Career created successfully",
    data: result,
  });
});

// ** update a career
const updateCareer = asyncHandler(async (req, res) => {
  const { jobId } = req.params;
  const body = req.body;
  const file = req.file as Express.Multer.File;
  const result = await CareerServices.updateCareer(jobId, body, file);

  sendResponse(res, {
    statuscode: StatusCodes.OK,
    success: true,
    message: "Career updated successfully",
    data: result,
  });
});

// ** delete a career
const deleteCareer = asyncHandler(async (req, res) => {
  const { jobId } = req.params;
  await CareerServices.deleteCareer(jobId);

  sendResponse(res, {
    statuscode: StatusCodes.OK,
    success: true,
    message: "Career deleted successfully",
    data: null,
  });
});

export const CareerController = {
  getAllCareers,
  addNewCareer,
  deleteCareer,
  updateCareer,
};
