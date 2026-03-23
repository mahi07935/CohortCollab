const nodemailer = require("nodemailer");

async function sendWelcomeEmail(toEmail, name) {
  // Create a transporter using Gmail
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "cohortcollab1@gmail.com", // your Gmail
      pass: "qryr dskn ofad xuyf",  // use App Password if available
      // If you want, we can set up OAuth2 instead (safer)
    },
  });

  const mailOptions = {
    from: "CohortCollab <cohortcollab1@gmail.com>",
    to: toEmail,
    subject: `Welcome, ${name || "User"}! 🎉`,
    text: `Hi ${name || "there"}! Welcome to CohortCollab.`,
    html: `<h2>Hi ${name || "there"}!</h2><p>Welcome to <b>CohortCollab</b>. We’re excited to have you on board!</p>`,
  };

  // Send the email
  const info = await transporter.sendMail(mailOptions);
  console.log("Email sent:", info.messageId);
}

module.exports = sendWelcomeEmail;
