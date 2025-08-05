import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: boolean;
}

export function FeatureCard({ title, description, icon: Icon, gradient = false }: FeatureCardProps) {
  return (
    <Card className={`group hover:shadow-glow transition-all duration-300 hover:scale-[1.02] ${gradient ? 'bg-gradient-warm border-primary/20' : 'shadow-warm'}`}>
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-center">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}