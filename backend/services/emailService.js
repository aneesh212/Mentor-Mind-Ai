const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, html) => {
  const user = process.env.SMTP_EMAIL?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");

  if (!user || !pass) {
    throw new Error("SMTP_EMAIL and SMTP_PASS must be configured in backend/.env");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  return transporter.sendMail({
    from: `"MentorMind AI" <${user}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendEmail;
