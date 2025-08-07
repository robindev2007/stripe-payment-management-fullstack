import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { ImageControllers } from "../controller/image.controller";
import { ImageSchemaValidation } from "../validation/image.validation";

const router = Router();

// _> Delete review image
router
  .route("/delete-review-image/:id")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN", "USER"),
    sanitizeClientDataViaZod(ImageSchemaValidation.deleteImage),
    ImageControllers.deleteReviewImage,
  );

// _> Retrieve all places route
router
  .route("/delete-place-image/:imageType/:id")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN", "USER"),
    ImageControllers.deletePlaceSingleImage,
  );

router
  .route("/delete-place-gallery-image/:placeId")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN", "USER"),
    ImageControllers.deletePlaceGallerySingleImage,
  );
export const DeleteImageRoutes = router;
