import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { T_typeOfImage } from "../repository/image.repository";
import { ImageServices } from "../service/image.service";

// ** delete review image
const deleteReviewImage = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const result = await ImageServices.deleteReviewImageFromDb(
    id,
    userId,
    req.body.imageUrl,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review image is deleted successfully",
    data: result,
  });
});

// ** delete place item image
const deletePlaceSingleImage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { id, imageType } = req.params as {
    id: string;
    imageType: T_typeOfImage;
  };

  const result = await ImageServices.deleteSinglePlaceImageFromDb(
    id,
    userId,
    imageType,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: `Place ${imageType === "ITEMIMAGE" ? "item" : "featured"} image is deleted successfully`,
    data: result,
  });
});

// ** delete place item image
const deletePlaceGallerySingleImage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { placeId } = req.params as {
    placeId: string;
  };
  const { imageUrl } = req.body;

  const result = await ImageServices.deleteGallerySingleImages(
    placeId,
    userId,
    imageUrl,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: `Place gallery image deleted`,
    data: result,
  });
});

export const ImageControllers = {
  deleteReviewImage,
  deletePlaceSingleImage,
  deletePlaceGallerySingleImage,
};
