import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import httpStatusCodes from "http-status-codes";
import { StripeService } from "../service/stripe.service";

const createPaymentIntent = asyncHandler(async (req, res) => {
  const paymentIntent = await StripeService.createPaymentIntent(req.body);

  sendResponse(res, {
    success: true,
    statuscode: httpStatusCodes.OK,
    message: "Payment intent create success",
    data: {
      clientSecret: paymentIntent.client_secret,
    },
  });
});

export const StripeController = {
  createPaymentIntent,
};

// Commit
