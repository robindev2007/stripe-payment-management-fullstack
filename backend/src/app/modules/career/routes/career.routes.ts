import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import { multerUpload } from "../../../middleware/multer";
import parseBodyData, {
  parseBodyDataInUpdatableRoutes,
} from "../../../middleware/parse-bodyData";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { CareerController } from "../controller/career.controller";
import { ValidateCareerViaZOD } from "../validation/career.validation";

const router = Router();

// _> Get all careers route
router.route("/").get(CareerController.getAllCareers);

// _> Add new career route
router
  .route("/create")
  .post(
    authGuard("SUPER_ADMIN", "ADMIN"),
    multerUpload("careers").single("career-image"),
    parseBodyData(),
    sanitizeClientDataViaZod(ValidateCareerViaZOD.validateCreateCareer),
    CareerController.addNewCareer,
  );

// _> Update career route
router
  .route("/:jobId/update")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN"),
    multerUpload("careers").single("career-image"),
    parseBodyDataInUpdatableRoutes(),
    sanitizeClientDataViaZod(ValidateCareerViaZOD.validateUpdateCareer),
    CareerController.updateCareer,
  );

// _> Delete careers route
router.route("/:jobId/delete").delete(CareerController.deleteCareer);

export const CareerRoutes = router;
