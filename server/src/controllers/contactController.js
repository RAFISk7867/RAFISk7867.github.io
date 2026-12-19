import crypto from 'crypto';
import { z } from 'zod';
import { Message } from '../models/Message.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendContactNotification } from '../services/mailService.js';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(140, 'Subject must be 140 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(2500, 'Message must be 2500 characters or fewer.'),
  website: z.string().optional().default(''),
});

export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message, website } = req.validatedBody;

  // Honeypot spam trap: silently reject automated bots without saving.
  if (website && website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Message received.',
      data: { saved: false, emailSent: false },
    });
  }

  const rawIp = req.ip || req.socket?.remoteAddress || '';
  const ipHash = rawIp
    ? crypto.createHash('sha256').update(rawIp).digest('hex').slice(0, 16)
    : '';
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 300);

  const savedMessage = await Message.create({
    name,
    email,
    subject,
    message,
    ipHash,
    userAgent,
  });

  let emailSent = false;
  let emailStatus = 'not_configured';

  try {
    const mailResult = await sendContactNotification({
      name,
      email,
      subject,
      message,
      messageId: savedMessage._id.toString(),
    });
    if (mailResult.sent) {
      emailSent = true;
      emailStatus = 'sent';
      savedMessage.emailSent = true;
      await savedMessage.save();
    } else {
      emailStatus = mailResult.reason || 'not_configured';
    }
  } catch (err) {
    console.error('[Mail] Failed to send notification email:', err.message);
    emailStatus = 'delivery_failed';
  }

  const responseMessage = emailSent
    ? 'Message saved and notification email sent. Thank you for reaching out.'
    : emailStatus === 'not_configured'
      ? 'Message saved to database. Email notifications will activate once SMTP credentials are configured.'
      : 'Message saved to database, though email notification could not be delivered right now.';

  return res.status(201).json({
    success: true,
    message: responseMessage,
    data: {
      id: savedMessage._id,
      saved: true,
      emailSent,
      emailStatus,
      createdAt: savedMessage.createdAt,
    },
  });
});
