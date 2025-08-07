import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import { multerUpload } from "../../../middleware/multer";
import parseBodyData, {
  parseBodyDataInUpdatableRoutes,
} from "../../../middleware/parse-bodyData";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { ReviewControllers } from "../controller/review.controller";
import { ReviewValidationSchemas } from "../validation/review.validation";

const router = Router();

// _> Retrieve all the review from db
router.route("/").get(ReviewControllers.getAllReviews);

// _> Create a review
router.route("/create").post(
  // ? without login no one can't `comment`
  authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),

  // ? upload the file via multer to `/public/uploads/reviews` folder for temporary basis
  multerUpload("reviewImages").array("images", 5),

  // ? will parse the for data into Json
  parseBodyData(),

  // ? sanitizing the data with `zod`
  sanitizeClientDataViaZod(ReviewValidationSchemas.create),

  ReviewControllers.createReview,
);

// _> Update review
router.route("/:id/update").patch(
  // ? without login no one can't update `comment`
  authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),

  // ? update uploaded review picture via multer to `/public/uploads/reviews` folder for temporary basis
  multerUpload("reviewImages").array("images", 5),

  // ? will parse the for data into Json
  parseBodyDataInUpdatableRoutes(),

  // ? sanitizing the data with `zod`
  sanitizeClientDataViaZod(ReviewValidationSchemas.update),
  ReviewControllers.updateReview,
);

// _> Update specific review image
router.route("/update-individual-review-image/:id/update").patch(
  // ? without login no one can't update `comment`
  authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),

  // ? update uploaded review picture via multer to `/public/uploads/reviews` folder for temporary basis
  multerUpload("reviewImages").single("images"),

  // ? will parse the for data into Json
  parseBodyDataInUpdatableRoutes(),

  // ? sanitizing the data with `zod`
  sanitizeClientDataViaZod(ReviewValidationSchemas.updateReviewImage),
  ReviewControllers.updateOnlyReviewImage,
);

// _> Delete review
router
  .route("/:id/delete")
  .delete(
    authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),
    ReviewControllers.deleteReview,
  );

//////////////////////////////////// Replies //////////////////////////////////////

//  Get all the replies 🪶
router.route("/replies").get(ReviewControllers.getReplies);

//  Get individual replies by review id 🪶
router.route("/replies/:commentId").get(ReviewControllers.getRepliesByReviewID);

// Create a reply to reviews 🪶
router.route("/replies/create").post(
  authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),
  // ? sanitizing the data with `zod`
  sanitizeClientDataViaZod(ReviewValidationSchemas.createReply),
  ReviewControllers.createReply,
);

// Update a reply to reviews 🪶
router.route("/replies/:id/update").patch(
  authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),
  // ? sanitizing the data with `zod`
  sanitizeClientDataViaZod(ReviewValidationSchemas.updateReply),
  ReviewControllers.updateReply,
);

// Delete a reply to reviews 🪶
router
  .route("/replies/:id/delete")
  .delete(
    authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),
    ReviewControllers.deleteReply,
  );

//////////////////////////////////// Review's //////////////////////////////////////

// _> get review by id
router
  .route("/:id")

  .get(
    authGuard("ADMIN", "SUPER_ADMIN", "USER", "OWNER"),
    ReviewControllers.getSingleReview,
  );

router
  .route("/place-reviews/:placeId")
  .get(ReviewControllers.getReviewByPlaceId);

export const ReviewRoutes = router;
