const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_APP_PASSWORD;

if (!gmailUser || !gmailPass) {
  throw new Error("Missing env vars: GMAIL_USER and GMAIL_APP_PASSWORD");
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: gmailUser,
    pass: gmailPass,
  },
});

app.get("/", (req, res) => {
  res.send("PITC Email Server Running");
});

app.post("/send-email", async (req, res) => {
  const { toEmail, toName, loginEmail, tempPassword } = req.body || {};

  if (!toEmail || !toName || !loginEmail || !tempPassword) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await transporter.sendMail({
      from: `PITC SmartCare <${gmailUser}>`,
      to: toEmail,
      subject: "PITC SmartCare Agent Portal Registration",
      html: `
        <h2>Dear ${toName},</h2>
        <p>Your PITC SmartCare Human Agent Portal account has been created.</p>
        <p><b>Login Email:</b> ${loginEmail}</p>
        <p><b>Temporary Password:</b> ${tempPassword}</p>
        <p>Please login and change your password.</p>
        <br/>
        <p>Regards,<br/>PITC SmartCare Team</p>
      `,
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error?.message || String(error) });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Server running on port ${port}`));
