import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to, subject, html) => {
  try {
    if (
      !process.env.EMAIL_USER ||
      process.env.EMAIL_USER.includes('your_email') ||
      !process.env.EMAIL_PASS ||
      process.env.EMAIL_PASS.includes('your_app_password')
    ) {
      console.log('------------------------------------');
      console.log(`[MOCK EMAIL] To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log('Content:');
      console.log(html.replace(/<[^>]*>/g, '\n').trim());
      console.log('------------------------------------');
      return;
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    });
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error('Email sending error:', error);
    if (process.env.NODE_ENV === 'development') {
      console.log('------------------------------------');
      console.log('[DEVELOPMENT MODE] Email failed to send via nodemailer.');
      console.log('Check email configuration in server/.env.');
      console.log(`Simulated Email content for To: ${to}`);
      console.log(html.replace(/<[^>]*>/g, '\n').trim());
      console.log('------------------------------------');
      return;
    }
    throw error;
  }
};

export const sendVerificationEmail = (email, token) => {
  const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${token}`;
  const html = `
    <h2>Email Verification</h2>
    <p>Click the link below to verify your email:</p>
    <a href="${verificationUrl}">${verificationUrl}</a>
    <p>This link expires in 24 hours.</p>
  `;
  return sendEmail(email, 'Verify Your Email', html);
};

export const sendPasswordResetEmail = (email, token) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
  const html = `
    <h2>Password Reset Request</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${resetUrl}">${resetUrl}</a>
    <p>This link expires in 1 hour.</p>
  `;
  return sendEmail(email, 'Reset Your Password', html);
};

export const sendLowStockAlert = (itemName, currentQuantity, threshold) => {
  const html = `
    <h2>Low Inventory Alert</h2>
    <p><strong>Item:</strong> ${itemName}</p>
    <p><strong>Current Quantity:</strong> ${currentQuantity}</p>
    <p><strong>Threshold:</strong> ${threshold}</p>
    <p>Please refill the inventory.</p>
  `;
  return sendEmail(process.env.ADMIN_EMAIL, `Low Stock Alert: ${itemName}`, html);
};
