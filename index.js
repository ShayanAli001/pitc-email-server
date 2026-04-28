const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('PITC Email Server Running ✅');
});

app.post('/send-email', async (req, res) => {
  const { toEmail, toName, loginEmail, tempPassword } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: `PITC SmartCare <${process.env.GMAIL_USER}>`,
      to: toEmail,
      subject: 'PITC SmartCare Agent Portal Registration',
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
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));