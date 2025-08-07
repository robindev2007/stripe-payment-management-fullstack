import { Router } from "express";
import { StripeController } from "../controller/stripe.controller";

const router = Router();

router.post("/create-payment-intent", StripeController.createPaymentIntent);

export const StripeRoutes = router;
