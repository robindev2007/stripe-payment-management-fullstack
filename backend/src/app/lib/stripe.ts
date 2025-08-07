import Stripe from "stripe";
import env from "../../config";

const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-04-30.basil",
});

export default stripe;
