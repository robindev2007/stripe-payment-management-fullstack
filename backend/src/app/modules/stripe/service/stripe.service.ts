import { PaymentRepository } from "../repository/stripe.repository";
import { PaymentIntentPayload } from "../types/stripe.types";

const createPaymentIntent = async (payload: PaymentIntentPayload) => {
  return PaymentRepository.createPaymentIntent(payload);
};

export const StripeService = {
  createPaymentIntent,
};
