import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { EmailComposer } from '@/components/EmailComposer';
import { FeatureCard } from '@/components/FeatureCard';
import { ConfigurationPanel } from '@/components/ConfigurationPanel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Shield, History, Mail, Users, Sparkles, Settings } from 'lucide-react';
import { generateEmailContent, sendEmails, getSentEmails, type Recipient, type EmailData } from '@/services/emailService';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [sentEmails, setSentEmails] = useState<EmailData[]>(getSentEmails());
  const { toast } = useToast();

  const handleGenerate = async (prompt: string, recipients: Recipient[]): Promise<string> => {
    try {
      const content = await generateEmailContent(prompt, recipients);
      return content;
    } catch (error) {
      throw new Error('Failed to generate email content');
    }
  };

  const handleSend = async (subject: string, content: string, recipients: Recipient[]): Promise<void> => {
    try {
      await sendEmails(subject, content, recipients);
      setSentEmails(getSentEmails());
    } catch (error) {
      throw new Error('Failed to send emails');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-warm">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="compose" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
            <TabsTrigger value="compose" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Compose
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              History
            </TabsTrigger>
            <TabsTrigger value="config" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Config
            </TabsTrigger>
            <TabsTrigger value="features" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Features
            </TabsTrigger>
          </TabsList>

          <TabsContent value="compose" className="space-y-8">
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="text-4xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
                Create AI-Powered Emails
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Generate professional, engaging emails using artificial intelligence. 
                Simply describe what you want to say, and let AI craft the perfect message.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <EmailComposer onGenerate={handleGenerate} onSend={handleSend} />
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">Email History</h2>
              <p className="text-muted-foreground">
                View all your previously sent AI-generated emails
              </p>
            </div>

            {sentEmails.length === 0 ? (
              <Card className="max-w-md mx-auto text-center shadow-warm">
                <CardContent className="pt-6">
                  <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No emails sent yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start by composing your first AI-generated email
                  </p>
                  <Button onClick={() => window.location.hash = '#compose'} variant="premium">
                    Compose Email
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 max-w-4xl mx-auto">
                {sentEmails.reverse().map((email, index) => (
                  <Card key={index} className="shadow-warm hover:shadow-glow transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{email.subject}</CardTitle>
                        <Badge variant="secondary">
                          {email.recipients.length} recipient{email.recipients.length !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                      <CardDescription>
                        Sent on {new Date(email.timestamp).toLocaleDateString()} at{' '}
                        {new Date(email.timestamp).toLocaleTimeString()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-sm mb-2">Recipients:</h4>
                          <div className="flex flex-wrap gap-1">
                            {email.recipients.map((recipient) => (
                              <Badge key={recipient.id} variant="outline" className="text-xs">
                                {recipient.email}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-2">Content Preview:</h4>
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {email.content.substring(0, 200)}...
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="config" className="space-y-8">
            <ConfigurationPanel />
          </TabsContent>

          <TabsContent value="features" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">Powerful Features</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover what makes AI Craft Mail the perfect solution for your email marketing needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <FeatureCard
                title="AI-Powered Generation"
                description="Advanced AI understands your prompts and generates professional, engaging email content tailored to your needs."
                icon={Brain}
                gradient
              />
              <FeatureCard
                title="Lightning Fast"
                description="Generate and send emails in seconds, not hours. Perfect for time-sensitive campaigns and communications."
                icon={Zap}
              />
              <FeatureCard
                title="Secure & Reliable"
                description="Your data is protected with enterprise-grade security. All communications are encrypted and secure."
                icon={Shield}
                gradient
              />
              <FeatureCard
                title="Bulk Recipients"
                description="Easily manage and send emails to multiple recipients with a simple, intuitive interface."
                icon={Users}
              />
              <FeatureCard
                title="Email History"
                description="Keep track of all your sent emails with detailed history and analytics for better campaign management."
                icon={History}
                gradient
              />
              <FeatureCard
                title="Smart Editing"
                description="Fine-tune AI-generated content with our smart editor before sending to ensure perfect messaging."
                icon={Sparkles}
              />
            </div>

            <div className="text-center">
              <Card className="max-w-2xl mx-auto shadow-warm">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
                  <p className="text-muted-foreground mb-6">
                    Join thousands of users who are already creating amazing emails with AI
                  </p>
                  <Button size="xl" variant="magic" className="w-full max-w-xs">
                    Start Creating Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-border/50 bg-card/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Created with ❤️ by <span className="font-semibold text-primary">Sanjay Bukka</span> for Lumio Partners Assignment
            </p>
            <p className="text-xs text-muted-foreground">
              Built with React, TypeScript, and modern web technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
