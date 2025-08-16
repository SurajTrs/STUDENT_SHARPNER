const Razorpay = require("../config/razorpay");
const crypto = require("crypto");

exports.createOrder = async (req, res) => {
  const { amount } = req.body;

  try {
    const options = {
      amount: parseInt(amount.replace(/[₹,]/g, "")) * 100, // convert ₹2,999 to 299900
      currency: "INR",
      receipt: "receipt_order_" + Date.now(),
    };

    const order = await Razorpay.orders.create(options);
    res.status(200).json({ order });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    res.status(200).json({ success: true });
  } else {
    res.status(400).json({ success: false, message: "Payment verification failed" });
  }
};
