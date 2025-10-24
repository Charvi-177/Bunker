// routes/paymentRoutes.js
import express from "express";
import Stripe from "stripe";

const router = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
});

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount, currency = "inr", quantity = 1, hostelId, customer } = req.body || {};
    if (!amount || !hostelId || !customer?.name || !customer?.email) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const origin = req.headers.origin || `${req.protocol}://${req.get("host")}`;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      automatic_payment_methods: { enabled: true },
      line_items: [
        {
          price_data: {
            currency,
            unit_amount: Number(amount),
            product_data: {
              name: "Hostel Booking",
              metadata: { hostelId },
            },
          },
          quantity: Number(quantity) || 1,
        },
      ],
      customer_email: customer.email,
      metadata: {
        hostelId,
        customerName: customer.name,
        customerPhone: customer.phone || "",
      },
      success_url: `${origin}/checkout?success=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=1`,
    });

    return res.status(200).json({ id: session.id, url: session.url });
  } catch (err) {
    console.error("Stripe session error:", err);
    return res.status(500).json({ message: "Failed to create checkout session", error: err.message });
  }
});

export default router;
