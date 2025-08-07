import stripe from "../../../lib/stripe";
import { PaymentIntentPayload } from "../types/stripe.types";

const createPaymentIntent = async (payload: PaymentIntentPayload) => {
  return await stripe.paymentIntents.create({
    amount: payload.paymentAmount,
    currency: payload.currency,
    automatic_payment_methods: {
      enabled: true,
    },
  });
};

export const PaymentRepository = {
  createPaymentIntent,
};
