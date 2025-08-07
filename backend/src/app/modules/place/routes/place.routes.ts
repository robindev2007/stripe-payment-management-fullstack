import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import { multerUpload } from "../../../middleware/multer";
import parseBodyData from "../../../middleware/parse-bodyData";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { PlaceControllers } from "../controller/place.controller";
import { PlaceSchemaValidation } from "../validation/place.validation";

const router = Router();

// _> Retrieve all places route
router.route("/").get(PlaceControllers.getAllPlaces);

// _> Retrieve owners and admin added places
router
  .route("/my-places")
  .get(
    authGuard("ADMIN", "SUPER_ADMIN", "OWNER"),
    PlaceControllers.getMyPlaces,
  );

// _> Retrieve admin approval needed places
router.route("/admin-approval").get(PlaceControllers.getAdminApprovalPlace);

// _> Retrieve all cities listed on the db
router.route("/cities").get(PlaceControllers.getAllTheCities);

// _> Retrieve all countries listed on the db
router.route("/countries").get(PlaceControllers.getAllTheCountries);

// _> Retrieve all countries listed on the db
router.route("/categories").get(PlaceControllers.getAllTheCategories);

// _> Dashboard place total `view count`, `reviews`, `active places`
router.route("/stats").get(PlaceControllers.getAllPlacesStats);

// _> Create new place route
router.route("/create").post(
  authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),

  // ? upload the file via multer to /public/uploads folder for temporary basis
  multerUpload("places").fields([
    { name: "item-image", maxCount: 1 },
    { name: "featured-image", maxCount: 1 },
    { name: "gallery-images", maxCount: 5 },
  ]),

  // ? will parse the for data into Json
  parseBodyData(),

  // ? data validation via zod
  sanitizeClientDataViaZod(PlaceSchemaValidation.createPlaceValidationSchema),
  PlaceControllers.createANewPlace,
);

// _> Update place
router.route("/:id/update-info").patch(
  authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
  // ? data validation via zod
  sanitizeClientDataViaZod(PlaceSchemaValidation.update),
  PlaceControllers.updateExistingPlace,
);

// _> Update place count views
router
  .route("/increment-views/:placeId")
  .patch(
    sanitizeClientDataViaZod(PlaceSchemaValidation.update),
    PlaceControllers.updatePlaceCount,
  );

// _> Update featured image
router
  .route("/update-featured-image/:id")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    multerUpload("places").single("featured-image"),
    PlaceControllers.updateFeaturedImage,
  );

// _> Update place item image
router
  .route("/update-item-image/:id")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    multerUpload("places").single("item-image"),
    PlaceControllers.updateItemImage,
  );

// _> Update place gallery images
router
  .route("/update-gallery-image/:id")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    multerUpload("places").array("gallery-images", 5),
    PlaceControllers.updateGalleryImages,
  );

// _> Update place's country image thumbnail
router
  .route("/update-country-image/:placeId")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    multerUpload("places").single("country-images"),
    PlaceControllers.updateCountryImages,
  );

// _> Update place's city image thumbnail
router
  .route("/update-city-image/:placeId")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    multerUpload("places").single("city-images"),
    PlaceControllers.updateCityImages,
  );

///////////////////////////////////// Dynamic routes /////////////////////////////////////

// _> get single place route
router.route("/:id").get(PlaceControllers.getSinglePlace);

// _> Delete place
router
  .route("/:id/delete")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN", "OWNER"),
    PlaceControllers.deletePlace,
  );

export const PlaceRoutes = router;
