import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { OpeningHourControllers } from "../controller/opening-hour.controller";
import { OpeningHourSchemaValidation } from "../validation/opening-hour.validation";

const router = Router();

// _> Retrieve all the Opening hour from db
router.route("/").get(OpeningHourControllers.getAllOpeningHour);

// _> get Opening hour by id
router
  .route("/:id")
  .get(
    authGuard("SUPER_ADMIN", "ADMIN"),
    OpeningHourControllers.getSingleOpeningHour,
  );

// _> Create a Opening hour
router
  .route("/create")
  .post(
    authGuard("SUPER_ADMIN", "ADMIN"),
    sanitizeClientDataViaZod(OpeningHourSchemaValidation.create),
    OpeningHourControllers.createOpeningHour,
  );

// _> Update Opening hour
router
  .route("/update")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN"),
    sanitizeClientDataViaZod(OpeningHourSchemaValidation.update),
    OpeningHourControllers.updateOpeningHour,
  );

// _> Delete Opening hour
router
  .route("/:id/delete")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN"),
    OpeningHourControllers.deleteOpeningHour,
  );

export const OpeningHourRoutes = router;
