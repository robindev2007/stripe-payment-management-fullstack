import prisma from "../../../../utils/prisma.utils";

export type T_typeOfImage = "ITEMIMAGE" | "FEATUREDIMAGE";

export const ImageRepository = {
  deleteReviewImageFromDb: async (
    id: string,
    reviewImages: string[],
    imageUrl: string,
  ) => {
    console.log(imageUrl);

    console.log("🚀 ~ imageUrl:", imageUrl);
    const result = await prisma.review.update({
      where: {
        id,
      },
      data: {
        reviewImages: reviewImages.filter((image) => image !== imageUrl),
      },
    });
    return result;
  },

  // TODO --> delete place item image
  deletePlaceSingleImage: async (id: string, imageType: T_typeOfImage) => {
    const updateAblePayload =
      imageType === "FEATUREDIMAGE"
        ? { featuredImage: "" }
        : { itemImages: "" };

    // conditionally updating the item | featured images
    const result = await prisma.place.update({
      where: {
        id,
      },
      data: updateAblePayload,
      select: {
        placeName: true,
        itemImages: imageType === "ITEMIMAGE" ? true : false,
        featuredImage: imageType !== "ITEMIMAGE" ? true : false,
        id: true,
      },
    });
    return result;
  },

  // TODO --> delete place gallery item image
  deletePlaceGallerySingleImage: async (
    palaceId: string,
    imageUrl: string,
    existGalleryImages: string[],
  ) => {
    const result = await prisma.place.update({
      where: {
        id: palaceId,
      },
      data: {
        galleryImages: existGalleryImages.filter((image) => image !== imageUrl),
      },
    });
    return result;
  },
};
