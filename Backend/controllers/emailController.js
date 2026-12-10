
import nodemailer from "nodemailer";

export const sendEmail = (req, res) => {
  const { subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: subject,
    text: message,
  };

  transporter
    .sendMail(mailOptions)
    .then((info) => {
      res.status(200).json({
        message: "Email sent successfully",
        info: info.response,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Email not sent",
        error: error.message,
      });
    });
};
