import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Settings, Key, Mail, AlertCircle, CheckCircle } from 'lucide-react';

export function ConfigurationPanel() {
  const [geminiKey, setGeminiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '');
  const [gmailUser, setGmailUser] = useState(import.meta.env.VITE_GMAIL_USER || '');
  const [gmailPassword, setGmailPassword] = useState(import.meta.env.VITE_GMAIL_APP_PASSWORD || '');

  const isConfigured = geminiKey && gmailUser && gmailPassword;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Settings className="h-8 w-8" />
          API Configuration
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Configure your Gemini AI API key and Gmail credentials to enable full functionality
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {isConfigured ? (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              All APIs are configured! You can now generate and send emails.
            </AlertDescription>
          </Alert>
        ) : (
          <Alert className="border-orange-200 bg-orange-50">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              Please configure your API keys to enable full functionality.
            </AlertDescription>
          </Alert>
        )}

        <Card className="shadow-warm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Gemini AI Configuration
            </CardTitle>
            <CardDescription>
              Get your API key from{' '}
              <a 
                href="https://makersuite.google.com/app/apikey" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google AI Studio
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="gemini-key">Gemini API Key</Label>
              <Input
                id="gemini-key"
                type="password"
                placeholder="Enter your Gemini API key"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-warm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Gmail SMTP Configuration
            </CardTitle>
            <CardDescription>
              Use your Gmail account with an{' '}
              <a 
                href="https://support.google.com/accounts/answer/185833" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                App Password
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="gmail-user">Gmail Address</Label>
              <Input
                id="gmail-user"
                type="email"
                placeholder="your-email@gmail.com"
                value={gmailUser}
                onChange={(e) => setGmailUser(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="gmail-password">Gmail App Password</Label>
              <Input
                id="gmail-password"
                type="password"
                placeholder="Enter your Gmail app password"
                value={gmailPassword}
                onChange={(e) => setGmailPassword(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-warm bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Setup Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-blue-700">
            <div>
              <h4 className="font-semibold">1. Get Gemini API Key:</h4>
              <p>Visit Google AI Studio, create a project, and generate an API key</p>
            </div>
            <div>
              <h4 className="font-semibold">2. Setup Gmail App Password:</h4>
              <p>Enable 2-factor authentication on your Gmail account, then create an app password</p>
            </div>
            <div>
              <h4 className="font-semibold">3. Add to Environment:</h4>
              <p>Add these values to your .env file in the project root</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
