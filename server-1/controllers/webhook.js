import Stripe from "stripe";
import Transaction from "../models/transaction.js";
import User from "../models/user.js"; // Added missing import

export const StripeWebhooks = async (req, res) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object;
        const sessionListing = await stripe.checkout.sessions.list({
          payment_intent: paymentIntent.id,
        });
        const session = sessionListing.data[0];
        const { transactionId, appId } = session.metadata;

        if (appId === "chatgpt") {
          const transaction = await Transaction.findOne({
            _id: transactionId,
            isPaid: false,
          });

          // Update credits and transaction
          await User.updateOne(
            { _id: transaction.userId },
            {
              $inc: { credits: transaction.credits },
            },
          );

          // Update payment status
          transaction.isPaid = true;
          await transaction.save();
        } else {
          return res.json({
            received: true,
            message: "Ignored event: Invalid app",
          }); // Fixed syntax
        }
        break;

      default:
        console.log("Unhandled event type", event.type);
        break;
    }

    res.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    res.status(500).send("Internal Server Error");
  }
};
