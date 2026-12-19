import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let cachedTransporter = null;

export const isMailConfigured = () =>
  Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.smtp.to);

const getTransporter = () => {
  if (!isMailConfigured()) {
    return null;
  }
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const sendContactNotification = async ({ name, email, subject, message, messageId }) => {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#050408; color:#f4f4f8; padding:24px; border-radius:12px;">
      <h2 style="margin:0 0 12px; color:#a78bfa;">New Portfolio Contact Message</h2>
      <p style="margin:0 0 16px; color:#9ca3b4; font-size:14px;">Reference ID: ${escapeHtml(messageId)}</p>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#9ca3b4; width:90px;">From</td><td style="padding:8px 0;">${safeName}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3b4;">Email</td><td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#e8c87a;">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 0; color:#9ca3b4;">Subject</td><td style="padding:8px 0;">${safeSubject}</td></tr>
      </table>
      <div style="margin-top:18px; padding:16px; background:#100c1a; border:1px solid #28203a; border-radius:8px; line-height:1.6;">
        ${safeMessage}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: env.smtp.from || env.smtp.user,
    to: env.smtp.to,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `New message from ${name} <${email}>\nSubject: ${subject}\nRef: ${messageId}\n\n${message}`,
    html,
  });

  return { sent: true };
};
