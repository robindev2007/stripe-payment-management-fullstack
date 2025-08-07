import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import env from "../../config";
import sendResponse from "../../utils/sendResponse";
import { AuthRoutes } from "../modules/auth/routes/auth.routes";
import { CareerRoutes } from "../modules/career/routes/career.routes";
import { ContactUsRoutes } from "../modules/contact-us/routes/contact-us.routes";
import { FAQRoutes } from "../modules/faq/routes/faq.routes";
import { DeleteImageRoutes } from "../modules/image/routes/image.routes";
import { OpeningHourRoutes } from "../modules/opening-hour/routes/opening-hour.routes";
import { PlaceRoutes } from "../modules/place/routes/place.routes";
import { ReviewRoutes } from "../modules/review/routes/review.routes";
import { UserRoutes } from "../modules/user/routes/user.route";
import { WishListsRoutes } from "../modules/wishlist/routes/wishlist.routes";
import { StripeRoutes } from "../modules/stripe/routes/stripe.route";

const routes = Router();

type TRouteModules = { path: string; routes: Router };

const routesModule: TRouteModules[] = [
  {
    path: "/users",
    routes: UserRoutes,
  },
  {
    path: "/auth",
    routes: AuthRoutes,
  },
  {
    path: "/places",
    routes: PlaceRoutes,
  },
  {
    path: "/reviews",
    routes: ReviewRoutes,
  },
  {
    path: "/faqs",
    routes: FAQRoutes,
  },
  {
    path: "/contact-us",
    routes: ContactUsRoutes,
  },
  {
    path: "/opening-hours",
    routes: OpeningHourRoutes,
  },
  {
    path: "/wish-lists",
    routes: WishListsRoutes,
  },
  {
    path: "/careers",
    routes: CareerRoutes,
  },
  {
    path: "/stripe",
    routes: StripeRoutes,
  },
  {
    path: "/_",
    routes: DeleteImageRoutes,
  },

  // Extra but
  {
    path: "/route-lists",
    routes: routes.get("/", async (req, res) => {
      sendResponse(res, {
        statuscode: StatusCodes.OK,
        success: true,
        message: "Route Lists",
        data: routesModule.map(
          (item: TRouteModules) =>
            `${env.isDev ? env.LOCAL_BACKEND_URL : env.PROD_BACKEND_URL}/api/v1/${item.path}`,
        ),
      });
    }),
  },
];

// TODO: Implement routes here
routesModule.forEach((item: TRouteModules) =>
  routes.use(item.path, item.routes),
);

export default routes;
