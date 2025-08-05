// Simple Express server for handling email sending
// Created with ❤️ by Sanjay Bukka for Lumio Partners Assignment

import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create Gmail transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
};

// Email sending endpoint
app.post('/api/send-email', async (req, res) => {
  try {
    const { subject, content, recipients } = req.body;

    if (!subject || !content || !recipients || !Array.isArray(recipients)) {
      return res.status(400).json({ 
        error: 'Missing required fields: subject, content, recipients' 
      });
    }

    const transporter = createTransporter();

    // Send emails to all recipients
    const emailPromises = recipients.map(recipient => {
      return transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: recipient.email,
        subject: subject,
        html: content.replace(/\n/g, '<br>'),
        text: content
      });
    });

    await Promise.all(emailPromises);

    res.json({ 
      success: true, 
      message: `Email sent successfully to ${recipients.length} recipient(s)`,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      error: 'Failed to send email', 
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Email server is running' });
});

app.listen(PORT, () => {
  console.log(`Email server running on http://localhost:${PORT}`);
  console.log('Ready to send emails! 📧');
});
