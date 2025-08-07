import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import { multerUpload } from "../../../middleware/multer";
import { parseBodyDataInUpdatableRoutes } from "../../../middleware/parse-bodyData";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { UserControllers } from "../controller/user.controller";
import { UserSchemaValidation } from "../validation/user.validation";

const router = Router();

// _> Retrieve all the user from db
router
  .route("/")
  .get(authGuard("SUPER_ADMIN", "ADMIN"), UserControllers.getAllUsers);

// _> get user by email
router
  .route("/:emailId/email")
  .get(authGuard("SUPER_ADMIN", "ADMIN"), UserControllers.getSingleUserByMail);

// _> Create a user
router.route("/create").post(
  // // ? upload the file via multer to /public/uploads folder for temporary basis
  // multerUpload("users").single("file"),
  // // ? will parse the for data into Json
  // parseBodyData(),
  // ? data validation via zod
  sanitizeClientDataViaZod(UserSchemaValidation.createUserValidationSchema),
  UserControllers.createUser,
);

// _> Update User
router.route("/update").patch(
  multerUpload("users").single("file"),

  // ? will parse the for data into Json
  parseBodyDataInUpdatableRoutes(),

  // ? data validation via zod
  sanitizeClientDataViaZod(UserSchemaValidation.updateUserValidationSchema),
  UserControllers.updateUser,
);

// _> Delete User
router
  .route("/:id/delete")
  .delete(authGuard("SUPER_ADMIN", "ADMIN"), UserControllers.deleteUser);

// _> Delete User
router.route("/change-role").patch(
  authGuard("SUPER_ADMIN", "ADMIN"),
  // ? client data validation or sanitization 👌
  sanitizeClientDataViaZod(UserSchemaValidation.updateRoleValidationSchema),
  UserControllers.changeRole,
);

//////////////////////////////////// Dynamic Routes ///////////////////////////////////////

// _> get user by id
router
  .route("/:id")
  .get(authGuard("SUPER_ADMIN", "ADMIN"), UserControllers.getSingleUser);

export const UserRoutes = router;
