import nodemailer from 'nodemailer';

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendJoinConfirmationEmail(toEmail: string, applicantName: string): Promise<boolean> {
  const safeNameHtml = escapeHtml(applicantName);
  const subject = 'Thank you for showing interest in TRS';
  const text = `Dear ${applicantName},

Thank you for showing interest in TRS (The Robotics Society). Our team will contact you soon.

Best regards,
TRS Team`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for showing interest in TRS</title>
</head>
<body style="margin: 0; padding: 0; background-color: #080b16; color: #e8f0ff; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#080b16" style="padding: 40px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 540px; background-color: #0c1122; border: 1px solid rgba(0, 212, 255, 0.12); border-radius: 16px; overflow: hidden; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.65);">
          <!-- Header -->
          <tr>
            <td align="center" bgcolor="#030712" style="padding: 35px 20px; border-bottom: 1px solid rgba(0, 212, 255, 0.08);">
              <div style="font-size: 32px; font-weight: 900; color: #ffffff; letter-spacing: 6px; line-height: 1; text-transform: uppercase;">T<span style="color: #00d4ff;">R</span>S</div>
              <div style="font-size: 9px; color: rgba(232, 240, 255, 0.4); letter-spacing: 4px; margin-top: 8px; text-transform: uppercase; font-weight: 500;">The Robotics Society</div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding: 40px 35px; line-height: 1.7; font-size: 15px; color: rgba(232, 240, 255, 0.8);">
              <p style="margin-top: 0; margin-bottom: 20px; font-size: 16px; color: #ffffff; font-weight: 700;">Dear ${safeNameHtml},</p>
              <p style="margin-bottom: 25px;">Thank you for showing interest in <strong>TRS (The Robotics Society)</strong>. We are excited about your application and interest in joining our team of innovators and creators.</p>
              <p style="margin-bottom: 35px;">Our core team members will review your details soon and will get in touch with you shortly via email or phone call.</p>
              <table border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 10px;">
                <tr>
                  <td>
                    <div style="font-size: 14px; color: rgba(232, 240, 255, 0.5);">Best regards,</div>
                    <div style="font-size: 15px; color: #00d4ff; font-weight: 700; margin-top: 3px;">TRS Sathyabama Team</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td align="center" bgcolor="#030712" style="padding: 25px 20px; font-size: 11px; color: rgba(232, 240, 255, 0.35); border-top: 1px solid rgba(0, 212, 255, 0.04);">
              <p style="margin: 0; margin-bottom: 6px;">Sathyabama Institute of Science and Technology, Chennai</p>
              <p style="margin: 0;">&copy; 2026 The Robotics Society. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  // Fallback if SMTP environment variables are not fully configured
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log('--------------------------------------------------');
    console.log('📬  [Email Fallback - SMTP Not Configured]');
    console.log(`To:      ${toEmail}`);
    console.log(`Subject: ${subject}`);
    console.log('Body (HTML output is routed internally):');
    console.log(text);
    console.log('--------------------------------------------------');
    return true; 
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, 
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"TRS Sathyabama" <${SMTP_USER}>`,
      to: toEmail,
      subject: subject,
      text: text,
      html: html,
    });

    console.log(`✅  Email successfully sent to ${toEmail}`);
    return true;
  } catch (error) {
    console.error('❌  Error sending email via Nodemailer:', error);
    // Log the fallback anyway so the message is not completely lost
    console.log('--------------------------------------------------');
    console.log('📬  [Email Fallback - Transmission Failed]');
    console.log(`To:      ${toEmail}`);
    console.log(`Subject: ${subject}`);
    console.log('Body:');
    console.log(text);
    console.log('--------------------------------------------------');
    return false;
  }
}
