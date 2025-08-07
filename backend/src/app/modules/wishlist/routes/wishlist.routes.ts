import { Router } from "express";
import { authGuard } from "../../../middleware/auth";
import sanitizeClientDataViaZod from "../../../middleware/sanitizeClientDataViaZod";
import { WishListControllers } from "../controller/wishlist.controller";
import { WishListSchemaValidation } from "../validation/wishlist.validation";

const router = Router();

// _> Retrieve all the wishlist from db
router
  .route("/")
  .get(
    authGuard("SUPER_ADMIN", "ADMIN", "USER", "OWNER"),
    WishListControllers.getAllWishList,
  );

// _> get wishlist by id
router
  .route("/:id")
  .get(
    authGuard("SUPER_ADMIN", "ADMIN", "USER", "OWNER"),
    WishListControllers.getSingleWishList,
  );

// _> Create a wishlist
router
  .route("/create")
  .post(
    authGuard("SUPER_ADMIN", "ADMIN", "USER", "OWNER"),
    sanitizeClientDataViaZod(WishListSchemaValidation.create),
    WishListControllers.createWishList,
  );

// _> Update wishlist
router
  .route("/update")
  .patch(
    authGuard("SUPER_ADMIN", "ADMIN", "USER", "OWNER"),
    sanitizeClientDataViaZod(WishListSchemaValidation.update),
    WishListControllers.updateWishList,
  );

// _> Delete wishlist
router
  .route("/:id/delete")
  .delete(
    authGuard("SUPER_ADMIN", "ADMIN", "USER", "OWNER"),
    WishListControllers.deleteWishList,
  );

export const WishListsRoutes = router;
