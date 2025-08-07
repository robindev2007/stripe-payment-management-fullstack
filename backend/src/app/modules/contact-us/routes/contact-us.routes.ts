import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { ContactUsControllers } from "../controller/contact-us.controller";
import { ContactUsSchemaValidation } from "../validation/contact-us.validation";

const router = Router();

// _> Retrieve all the contactUs from db
router.route("/").get(ContactUsControllers.getAllContactUs);

// _> get contactUs by id
router
  .route("/:id")
  .get(
    authGuard("SUPER_ADMIN", "ADMIN"),
    ContactUsControllers.getSingleContactUs,
  );

// _> Create a contactUs
router
  .route("/create")
  .post(
    sanitizeClientDataViaZod(ContactUsSchemaValidation.create),
    ContactUsControllers.createContactUs,
  );

// _> Update contactUs
// router.route("/:id/update").patch(
//   authGuard("SUPER_ADMIN", "ADMIN"),
//   // ? data validation via zod
//   sanitizeClientDataViaZod(ContactUsSchemaValidation.update),
//   ContactUsControllers.updateContactUs,
// );

// _> Delete contactUs
router
  .route("/:id/delete")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN"),
    ContactUsControllers.deleteContactUs,
  );

export const ContactUsRoutes = router;
