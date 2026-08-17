import nodemailer from 'nodemailer';

const recipientEmail = process.env.CONTACT_TO_EMAIL || 'nexvoratechltd@gmail.com';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sendJson(response, statusCode, payload) {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify(payload));
}

function validatePayload(payload) {
  const errors = {};
  const name = String(payload?.name || '').trim();
  const email = String(payload?.email || '').trim();
  const message = String(payload?.message || '').trim();

  if (!name) {
    errors.name = 'Name is required.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Project details are required.';
  }

  return { errors, values: { name, email, message } };
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    sendJson(response, 405, { message: 'Method not allowed.' });
    return;
  }

  const { errors, values } = validatePayload(request.body || {});

  if (Object.keys(errors).length > 0) {
    sendJson(response, 400, { message: 'Please fix the highlighted fields.', errors });
    return;
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    sendJson(response, 500, { message: 'Email service is not configured yet.' });
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: `Nexvora Website <${smtpUser}>`,
    to: recipientEmail,
    replyTo: values.email,
    subject: `Nexvora project request from ${values.name}`,
    text: `Name: ${values.name}\nEmail: ${values.email}\n\nProject details:\n${values.message}`,
  });

  sendJson(response, 200, { message: 'Your message has been sent to Nexvora.' });
}
