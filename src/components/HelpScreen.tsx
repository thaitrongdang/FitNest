import React, { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { 
  ArrowLeft, 
  Search, 
  MessageCircle, 
  Shield, 
  Heart, 
  Users, 
  HelpCircle,
  Mail,
  Phone,
  ExternalLink
} from 'lucide-react';

interface HelpScreenProps {
  onBack: () => void;
}

export function HelpScreen({ onBack }: HelpScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const faqCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: Users,
      color: 'text-primary',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Simply download the app and sign up with your university email address. We\'ll verify your student status to ensure a safe community.'
        },
        {
          q: 'Is FitNest really free?',
          a: 'Yes! FitNest is completely free for all university students. No hidden fees, no premium subscriptions - just free matching.'
        },
        {
          q: 'What universities are supported?',
          a: 'We support over 50 German universities including TUM, LMU, Universität Hamburg, TU Berlin, and many more. If your university isn\'t listed, contact us!'
        }
      ]
    },
    {
      id: 'matching',
      title: 'Matching & Compatibility',
      icon: Heart,
      color: 'text-accent-salmon',
      questions: [
        {
          q: 'How does the AI matching work?',
          a: 'Our AI analyzes your lifestyle preferences, study habits, cleanliness levels, social preferences, and more to calculate compatibility scores with potential roommates.'
        },
        {
          q: 'What does the compatibility score mean?',
          a: 'Scores range from 0-100%. Higher scores indicate better compatibility based on shared preferences, lifestyle habits, and personality traits.'
        },
        {
          q: 'Can I filter matches by specific criteria?',
          a: 'Yes! You can filter by location, university, budget range, pet preferences, smoking habits, and more in your discovery settings.'
        },
        {
          q: 'How often do I get new matches?',
          a: 'New matches appear daily as new users join and our AI identifies compatible profiles. Check back regularly for fresh matches!'
        }
      ]
    },
    {
      id: 'safety',
      title: 'Safety & Verification',
      icon: Shield,
      color: 'text-accent-teal',
      questions: [
        {
          q: 'How do you verify student status?',
          a: 'We verify through official university email addresses and may require additional documentation. Only verified students can join our platform.'
        },
        {
          q: 'What if I encounter inappropriate behavior?',
          a: 'Report any inappropriate behavior immediately using the report button on profiles or in chats. We take safety seriously and investigate all reports.'
        },
        {
          q: 'Can I block someone?',
          a: 'Yes, you can block users from their profile or chat. Blocked users won\'t be able to see your profile or contact you.'
        },
        {
          q: 'Is my personal information safe?',
          a: 'We follow strict data protection laws (GDPR). Your personal information is encrypted and never shared with third parties without consent.'
        }
      ]
    },
    {
      id: 'messaging',
      title: 'Messaging & Communication',
      icon: MessageCircle,
      color: 'text-primary',
      questions: [
        {
          q: 'When can I message someone?',
          a: 'You can only message users you\'ve matched with (both of you liked each other\'s profiles). This ensures mutual interest.'
        },
        {
          q: 'Are there message limits?',
          a: 'No limits! Once matched, you can exchange unlimited messages with your potential roommates.'
        },
        {
          q: 'Can I share photos in messages?',
          a: 'Yes, you can share photos of apartments, rooms, or other relevant images to help with roommate decisions.'
        }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
           q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Help Center</span>
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Search */}
        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="text-sm">Live Chat</span>
          </Button>
          <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
            <Mail className="w-5 h-5 text-accent-teal" />
            <span className="text-sm">Email Support</span>
          </Button>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-4">
          {(searchQuery ? filteredCategories : faqCategories).map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.id} className="overflow-hidden">
                <div className="p-4 bg-muted/30">
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${category.color}`} />
                    <h3 className="font-medium">{category.title}</h3>
                    <Badge variant="secondary" className="ml-auto">
                      {category.questions.length}
                    </Badge>
                  </div>
                </div>
                
                <Accordion type="single" collapsible className="px-4">
                  {category.questions.map((faq, index) => (
                    <AccordionItem key={index} value={`${category.id}-${index}`}>
                      <AccordionTrigger className="text-sm text-left">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            );
          })}
        </div>

        {/* Contact Support */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h3 className="font-medium">Still need help?</h3>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Can't find what you're looking for? Our support team is here to help!
            </p>

            <div className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Live Chat
              </Button>
              
              <Button className="w-full justify-start" variant="outline">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
            </div>

            <div className="text-xs text-muted-foreground space-y-1">
              <p>• Live chat: Available 9 AM - 6 PM CET</p>
              <p>• Email response: Within 24 hours</p>
              <p>• Emergency support: 24/7 for safety issues</p>
            </div>
          </div>
        </Card>

        {/* Safety Resources */}
        <Card className="p-4 border-accent-salmon/20 bg-accent-salmon/5">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-accent-salmon" />
              <h3 className="font-medium text-accent-salmon">Safety First</h3>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Your safety is our top priority. Learn about our safety guidelines and how to stay safe while meeting potential roommates.
            </p>

            <Button variant="outline" size="sm" className="w-full border-accent-salmon/20 text-accent-salmon hover:bg-accent-salmon/10">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Safety Guidelines
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}