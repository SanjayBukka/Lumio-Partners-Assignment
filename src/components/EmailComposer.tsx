import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sparkles, Send, Users, Trash2, Plus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Recipient {
  id: string;
  email: string;
  name?: string;
}

interface EmailComposerProps {
  onGenerate: (prompt: string, recipients: Recipient[]) => Promise<string>;
  onSend: (subject: string, content: string, recipients: Recipient[]) => Promise<void>;
}

export function EmailComposer({ onGenerate, onSend }: EmailComposerProps) {
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [newRecipient, setNewRecipient] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  const addRecipient = () => {
    if (!newRecipient.trim()) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newRecipient)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    const newRec: Recipient = {
      id: Date.now().toString(),
      email: newRecipient.trim(),
    };

    setRecipients([...recipients, newRec]);
    setNewRecipient('');
    toast({
      title: "Recipient Added",
      description: `${newRec.email} has been added to the list.`,
    });
  };

  const removeRecipient = (id: string) => {
    setRecipients(recipients.filter(r => r.id !== id));
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt Required",
        description: "Please enter a prompt for email generation.",
        variant: "destructive"
      });
      return;
    }

    if (recipients.length === 0) {
      toast({
        title: "Recipients Required",
        description: "Please add at least one recipient.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const generated = await onGenerate(prompt, recipients);
      setGeneratedEmail(generated);
      toast({
        title: "Email Generated",
        description: "Your AI-powered email has been generated successfully!",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate email. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = async () => {
    if (!emailSubject.trim()) {
      toast({
        title: "Subject Required",
        description: "Please enter an email subject.",
        variant: "destructive"
      });
      return;
    }

    if (!generatedEmail.trim()) {
      toast({
        title: "Email Content Required",
        description: "Please generate or enter email content.",
        variant: "destructive"
      });
      return;
    }

    setIsSending(true);
    try {
      await onSend(emailSubject, generatedEmail, recipients);
      toast({
        title: "Emails Sent",
        description: `Successfully sent emails to ${recipients.length} recipients!`,
      });
      // Reset form
      setPrompt('');
      setGeneratedEmail('');
      setEmailSubject('');
      setRecipients([]);
    } catch (error) {
      toast({
        title: "Send Failed",
        description: "Failed to send emails. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Recipients Management */}
      <Card className="shadow-warm hover:shadow-glow transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Recipients Management
          </CardTitle>
          <CardDescription>
            Add email recipients for your AI-generated campaign
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter recipient email..."
              value={newRecipient}
              onChange={(e) => setNewRecipient(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addRecipient()}
              className="flex-1"
            />
            <Button onClick={addRecipient} size="sm" variant="secondary">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>
          
          {recipients.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Recipients ({recipients.length})
              </Label>
              <div className="flex flex-wrap gap-2">
                {recipients.map((recipient) => (
                  <Badge
                    key={recipient.id}
                    variant="secondary"
                    className="flex items-center gap-1 px-3 py-1"
                  >
                    {recipient.email}
                    <button
                      onClick={() => removeRecipient(recipient.id)}
                      className="ml-1 hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Email Generation */}
      <Card className="shadow-warm hover:shadow-glow transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Email Generation
          </CardTitle>
          <CardDescription>
            Describe what kind of email you want to generate
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="prompt">Email Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="e.g., Write a professional email announcing a new product launch for our SaaS platform..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>
          
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating || !prompt.trim() || recipients.length === 0}
            variant="premium"
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate AI Email
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Email Editor */}
      {generatedEmail && (
        <Card className="shadow-warm hover:shadow-glow transition-all duration-300 animate-slide-up">
          <CardHeader>
            <CardTitle>Generated Email</CardTitle>
            <CardDescription>
              Review and edit your AI-generated email before sending
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject Line</Label>
              <Input
                id="subject"
                placeholder="Enter email subject..."
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
              />
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <Label htmlFor="content">Email Content</Label>
              <Textarea
                id="content"
                value={generatedEmail}
                onChange={(e) => setGeneratedEmail(e.target.value)}
                rows={12}
                className="resize-none font-mono text-sm"
              />
            </div>
            
            <Button 
              onClick={handleSend}
              disabled={isSending || !emailSubject.trim() || !generatedEmail.trim()}
              variant="magic"
              size="lg"
              className="w-full"
            >
              {isSending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending to {recipients.length} recipients...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send to {recipients.length} Recipients
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}