import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27-04-07-28-56-07-42-39" as any, 
  typescript: true,
});
