import express from "express";
import Stripe from "stripe";

const router = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
    typescript: true
});

router.post("/create-payment-intent", async (req, res) => {
  try {
    const cart = req.body.cart || [];
    const userId = req.body.userId || null;
    
    // Calculate order amount from cart
    const amount = cart.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    if (amount <= 0) {
      return res.status(400).json({ error: "Cart is empty or invalid." });
    }
    
    // Stripe expects amount in cents
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "eur",
      automatic_payment_methods: { enabled: true },
      shipping: req.body.shipping || undefined,
      metadata: {
        cart: JSON.stringify(cart),
        userId: userId || '',
        userEmail: req.body.userEmail || '',
        userName: req.body.userName || ''
      }
    });
    
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
