import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { FAQControllers } from "../controller/faq.controller";
import { FAQSchemaValidation } from "../validation/faq.validation";

const router = Router();

// _> Retrieve all the FAQ from db
router.route("/").get(FAQControllers.getAllFAQ);

// _> get FAQ by id
router
  .route("/:id")
  .get(authGuard("SUPER_ADMIN", "ADMIN"), FAQControllers.getSingleFAQ);

// _> Create a FAQ
router
  .route("/create")
  .post(
    authGuard("SUPER_ADMIN", "ADMIN"),
    sanitizeClientDataViaZod(FAQSchemaValidation.create),
    FAQControllers.createFAQ,
  );

// _> Update FAQ
router.route("/:id/update").patch(
  authGuard("SUPER_ADMIN", "ADMIN"),
  // ? data validation via zod
  sanitizeClientDataViaZod(FAQSchemaValidation.update),
  FAQControllers.updateFAQ,
);

// _> Delete FAQ
router
  .route("/:id/delete")
  .delete(authGuard("SUPER_ADMIN", "ADMIN"), FAQControllers.deleteFAQ);

export const FAQRoutes = router;
