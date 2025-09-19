const nodemailer = require("nodemailer");

const template = {
  subject: "Your Order is Prepared",
  body: (data) =>
    `Your Pizza${data.items.length > 1 ? "s" : ""} is prepared is prepared!`,
};

const user = process.env.NODEMAILER_EMAIL;
const pass = process.env.NODEMAILER_PASS;
const host = process.env.NODEMAILER_SMTP_HOST;

const transporter = nodemailer.createTransport({
  host,
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user,
    pass,
  },
});

async function sendEmail(data) {
  const { body, subject } = template;

  const mailOptions = {
    from: '"Pizza Delivery" <admin@admin.com>', // sender address
    to: "ahmedmawia.dev@gmail.com", // list of receiver
    subject: subject,
    text: body(data),
  };

  await transporter.sendMail(mailOptions);
}

module.exports = {
  sendEmail,
};
