import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";
import { deleteSingleFile } from "../../../../utils/deleteFile";
import { deleteFileByUrl } from "../../../../utils/unlinkExistingFile";
import { PlaceRepository } from "../../place/repository/place.repository";
import { ReviewRepository } from "../../review/repository/review.repository";
import { ImageRepository, T_typeOfImage } from "../repository/image.repository";

export const ImageServices = {
  deleteReviewImageFromDb: async (
    id: string,
    userId: string,
    imageUrl: string,
  ) => {
    if (!id) {
      throw new AppError(StatusCodes.BAD_REQUEST, "Id must be provided");
    }
    // TODO --> check if id exist on db or not
    const isReviewExist = await ReviewRepository.getReviewById(id);

    if (!isReviewExist) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "There is no review exist on this id",
      );
    }

    // TODO --> if review doesn't belongs to requested user

    if (userId !== isReviewExist.userId) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "You can't delete others review photo!",
      );
    }

    // TODO --> Filter out the image from the review which is going to be deleted
    // Fire and forget (non-blocking)
    (async () => {
      try {
        const galleryImages = isReviewExist.reviewImages;
        await deleteSingleFile(galleryImages[galleryImages.indexOf(imageUrl)]);
      } catch (error) {
        console.error("Error deleting files:", error);
      }
    })();

    const result = ImageRepository.deleteReviewImageFromDb(
      id,
      isReviewExist.reviewImages,
      imageUrl,
    );
    return result;
  },

  // Delete place item image from db
  deleteSinglePlaceImageFromDb: async (
    id: string,
    userId: string,
    imageType: T_typeOfImage,
  ) => {
    // checking place id is exist
    if (!id) {
      throw new AppError(StatusCodes.BAD_REQUEST, "PlaceId must be provided");
    }

    if (
      !imageType.includes("ITEMIMAGE") &&
      !imageType.includes("FEATUREDIMAGE")
    ) {
      throw new AppError(
        StatusCodes.NOT_ACCEPTABLE,
        "Image type should be specified in params to determine what to delete ~ 'ITEMIMAGE' | 'FEATUREDIMAGE' ",
      );
    }
    // TODO --> check if id exist on db or not
    const isPlaceExist = await PlaceRepository.getPlaceById(id);

    if (!isPlaceExist) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "There is no place exist on this id",
      );
    }

    // TODO --> if place doesn't belongs to requested user
    if (userId !== isPlaceExist.userId) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "You can't delete others added place photo!",
      );
    }

    // Fire and forget (non-blocking)
    if (imageType === "ITEMIMAGE") {
      if (!isPlaceExist.itemImages) {
        throw new AppError(
          StatusCodes.NOT_FOUND,
          "There is no item image remains to delete",
        );
      }
    } else if (imageType === "FEATUREDIMAGE") {
      if (!isPlaceExist.featuredImage) {
        throw new AppError(
          StatusCodes.NOT_FOUND,
          "There is no featured image remains to delete",
        );
      }
    }

    if (imageType === "ITEMIMAGE") {
      await deleteFileByUrl(isPlaceExist.itemImages);
    } else if (imageType === "FEATUREDIMAGE") {
      await deleteFileByUrl(isPlaceExist.featuredImage);
    }

    const result = ImageRepository.deletePlaceSingleImage(id, imageType);
    return result;
  },

  // Delete gallery image from db
  deleteGallerySingleImages: async (
    placeId: string,
    userId: string,
    imageUrl: string,
  ) => {
    // checking place id is exist
    if (!placeId) {
      throw new AppError(StatusCodes.BAD_REQUEST, "PlaceId must be provided");
    }

    // TODO --> check if id exist on db or not
    const isPlaceExist = await PlaceRepository.getPlaceById(placeId);

    if (!isPlaceExist) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "There is no place exist on this id",
      );
    }

    // TODO --> if place doesn't belongs to requested user
    if (userId !== isPlaceExist.userId) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "You can't delete others added place photo!",
      );
    }

    if (isPlaceExist.galleryImages.length) {
      await deleteFileByUrl(imageUrl);
    }

    const result = ImageRepository.deletePlaceGallerySingleImage(
      placeId,
      imageUrl,
      isPlaceExist.galleryImages,
    );
    return result;
  },
};
