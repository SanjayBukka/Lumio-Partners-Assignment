// Email service for handling AI generation and email sending
// Created with ❤️ by Sanjay Bukka for Lumio Partners Assignment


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

// Mock AI service - will be replaced with actual Gemini API call
export async function generateEmailContent(prompt: string, recipients: Recipient[]): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock response based on prompt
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

// Mock email sending service - will be replaced with actual Gmail API
export async function sendEmails(subject: string, content: string, recipients: Recipient[]): Promise<void> {
  // Simulate sending delay
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Mock email data for storage
  const emailData: EmailData = {
    subject,
    content,
    recipients,
    timestamp: new Date().toISOString()
  };
  
  // Store in localStorage for now (will be replaced with Supabase)
  const existingEmails = JSON.parse(localStorage.getItem('sentEmails') || '[]');
  existingEmails.push(emailData);
  localStorage.setItem('sentEmails', JSON.stringify(existingEmails));
  
  console.log('Email sent successfully:', emailData);
}

// Get sent emails history
export function getSentEmails(): EmailData[] {
  return JSON.parse(localStorage.getItem('sentEmails') || '[]');
}