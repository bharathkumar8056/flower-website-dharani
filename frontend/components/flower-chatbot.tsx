'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { occasions, occasionMessages } from '@/lib/products';
import Link from 'next/link';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  quickActions?: Array<{ label: string; action: string }>;
}

export function FlowerChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Welcome to Blossom! 🌸 What brings you here today? Looking for flowers for a special occasion?',
      quickActions: occasions.map((occ) => ({
        label: occ.label,
        action: occ.id,
      })),
    },
  ]);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);

  const handleOccasionSelect = (occasionId: string) => {
    setSelectedOccasion(occasionId);

    // Add user message
    const occasion = occasions.find((o) => o.id === occasionId);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        type: 'user',
        content: occasion?.label || '',
      },
    ]);

    // Add bot response
    const messages_array = occasionMessages[occasionId] || [];
    const randomMessage =
      messages_array[Math.floor(Math.random() * messages_array.length)];

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          content: randomMessage || 'I can help you find the perfect flowers! 💐',
          quickActions: [
            { label: 'Browse Products', action: 'browse' },
            { label: 'Another Occasion', action: 'restart' },
          ],
        },
      ]);
    }, 500);
  };

  const handleAction = (action: string) => {
    if (action === 'browse') {
      window.location.href = '/products';
    } else if (action === 'restart') {
      setMessages([
        {
          id: '1',
          type: 'bot',
          content:
            'Welcome to Blossom! 🌸 What brings you here today? Looking for flowers for a special occasion?',
          quickActions: occasions.map((occ) => ({
            label: occ.label,
            action: occ.id,
          })),
        },
      ]);
      setSelectedOccasion(null);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground p-4 shadow-lg transition-all hover:scale-110 active:scale-95"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-24px)] bg-card border border-border rounded-lg shadow-xl flex flex-col h-96 md:h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-4 rounded-t-lg">
            <h3 className="font-display font-semibold text-lg">Blossom Assistant</h3>
            <p className="text-sm opacity-90">Find the perfect flowers</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-foreground rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>

                  {/* Quick Actions */}
                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.quickActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (
                              action.action === 'browse' ||
                              action.action === 'restart'
                            ) {
                              handleAction(action.action);
                            } else {
                              handleOccasionSelect(action.action);
                            }
                          }}
                          className={`w-full text-left px-3 py-2 rounded text-xs font-medium transition-colors ${
                            msg.type === 'user'
                              ? 'bg-primary-foreground/20 hover:bg-primary-foreground/30'
                              : 'bg-foreground/10 hover:bg-foreground/20'
                          }`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-border p-4 bg-card rounded-b-lg">
            <Link href="/products" className="block">
              <Button className="w-full bg-primary hover:bg-primary/90">
                Browse All Products
              </Button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
