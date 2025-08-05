// Email service for handling AI generation and email sending
// Created with ❤️ by Sanjay Bukka for Lumio Partners Assignment

import { GoogleGenerativeAI } from '@google/generative-ai';

export interface Recipient {
  id: string;
  email: string;
  name?: string;
}

export interface EmailData {
  subject: string;
  content: string;
  recipients: Recipient[];
  timestamp: string;
}

// Initialize Gemini AI
const getGeminiAPI = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file');
  }
  return new GoogleGenerativeAI(apiKey);
};

// Generate email content using Gemini AI
export async function generateEmailContent(prompt: string, recipients: Recipient[]): Promise<string> {
  try {
    const genAI = getGeminiAPI();
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const enhancedPrompt = `
    You are a professional email writer. Create a well-structured, engaging email based on the following request:

    "${prompt}"

    The email will be sent to ${recipients.length} recipient${recipients.length !== 1 ? 's' : ''}.

    Please include:
    - An appropriate subject line
    - Professional greeting
    - Clear and engaging content based on the request
    - Professional closing
    - Signature from "Sanjay Bukka, AI Craft Mail Team"

    Format the response as a complete email with subject line at the top.
    Make it professional yet warm and engaging.
    `;

    const result = await model.generateContent(enhancedPrompt);
    const response = result.response;
    const text = response.text();

    // Add a personal touch footer
    const emailWithFooter = text + `\n\n---\nThis email was crafted with ❤️ using AI technology and sent to ${recipients.length} recipient${recipients.length !== 1 ? 's' : ''}.`;

    return emailWithFooter;
  } catch (error) {
    console.error('Error generating email content:', error);
    // Fallback to mock content if API fails
    return generateMockEmailContent(prompt, recipients);
  }
}

// Fallback mock email generation
function generateMockEmailContent(prompt: string, recipients: Recipient[]): string {
  const mockEmail = `Subject: Exciting Updates Coming Your Way!

Dear Valued Customer,

${prompt.includes('product') ? 'We are thrilled to announce the launch of our revolutionary new product that will transform the way you work.' : 'We hope this email finds you well and thriving in your endeavors.'}

${prompt.includes('discount') || prompt.includes('sale') ? '🎉 Special offer: Get 30% off on all our premium services for a limited time!' : ''}

${prompt.includes('newsletter') ? 'Here are the latest updates and insights from our team:' : 'We wanted to reach out and share some exciting news with you:'}

• Enhanced features and improved user experience
• New integrations with popular tools
• Expanded customer support hours
• Exclusive access to beta features

${prompt.includes('meeting') || prompt.includes('schedule') ? 'We would love to schedule a brief call to discuss how we can better serve your needs.' : 'We are committed to providing you with the best possible experience and value.'}

Thank you for being part of our community. We look forward to continuing our journey together.

Best regards,
Sanjay Bukka
AI Craft Mail Team

P.S. ${prompt.includes('feedback') ? 'We would love to hear your thoughts and feedback!' : 'Stay tuned for more exciting updates coming soon!'}

---
This email was crafted with ❤️ using AI technology and sent to ${recipients.length} recipient${recipients.length !== 1 ? 's' : ''}.`;

  return mockEmail;
}

// Email sending service using backend server
export async function sendEmails(subject: string, content: string, recipients: Recipient[]): Promise<void> {
  try {
    // Call the backend server to send emails
    const response = await fetch('http://localhost:3001/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subject,
        content,
        recipients
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to send email');
    }

    const result = await response.json();
    console.log('Email sent successfully:', result);

    // Store email data locally for history
    const emailData: EmailData = {
      subject,
      content,
      recipients,
      timestamp: new Date().toISOString()
    };

    const existingEmails = JSON.parse(localStorage.getItem('sentEmails') || '[]');
    existingEmails.push(emailData);
    localStorage.setItem('sentEmails', JSON.stringify(existingEmails));

  } catch (error) {
    console.error('Error sending email:', error);

    // If server is not running, fall back to simulation
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.warn('Email server not running, simulating email send...');

      // Simulate sending delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Store email data locally
      const emailData: EmailData = {
        subject,
        content,
        recipients,
        timestamp: new Date().toISOString()
      };

      const existingEmails = JSON.parse(localStorage.getItem('sentEmails') || '[]');
      existingEmails.push(emailData);
      localStorage.setItem('sentEmails', JSON.stringify(existingEmails));

      console.log('Email simulated successfully (server not running)');
      return;
    }

    throw new Error('Failed to send email. Please check your server and credentials.');
  }
}

// Get sent emails history
export function getSentEmails(): EmailData[] {
  return JSON.parse(localStorage.getItem('sentEmails') || '[]');
}