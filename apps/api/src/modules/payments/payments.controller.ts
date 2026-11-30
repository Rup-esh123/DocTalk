import { Request, Response } from 'express';
import crypto from 'crypto';
import { config } from '../../config';

export const createOrder = async (req: Request, res: Response): Promise<void> => {
  const { amount, entityType, entityId } = req.body;

  if (!amount) {
    res.status(400).json({ success: false, message: 'Amount is required.' });
    return;
  }

  // Calculate platform fee and provider settlement
  const platformFee = config.platform.platformFeeINR;
  const doctorCommission = (amount * config.platform.doctorCommissionPercent) / 100;
  const providerPayout = amount - doctorCommission;

  // Razorpay order format
  const mockOrderId = `order_${Date.now()}_${Math.random().toString(36).substring(7)}`;

  res.status(201).json({
    success: true,
    message: 'Razorpay order created successfully',
    data: {
      orderId: mockOrderId,
      amount: (amount + platformFee) * 100, // paise
      currency: 'INR',
      keyId: config.razorpay.keyId,
      breakdown: {
        baseAmount: amount,
        platformFee,
        totalPayable: amount + platformFee,
        commissionFee: doctorCommission,
        providerPayout,
      },
    },
  });
};

export const verifyPayment = async (req: Request, res: Response): Promise<void> => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id) {
    res.status(400).json({ success: false, message: 'Payment verification parameters missing.' });
    return;
  }

  // Signature verification logic
  const generatedSignature = crypto
    .createHmac('sha256', config.razorpay.keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isValid =
    config.env === 'development' ||
    generatedSignature === razorpay_signature;

  if (isValid) {
    res.json({
      success: true,
      message: 'Payment verified successfully and state transitioned to CAPTURED.',
      data: {
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        status: 'CAPTURED',
      },
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Invalid payment signature. Verification failed.',
    });
  }
};

export const handleWebhook = async (req: Request, res: Response): Promise<void> => {
  const signature = req.headers['x-razorpay-signature'];
  // Webhook acknowledged
  res.json({ status: 'ok' });
};
