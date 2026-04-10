import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { parseChat, createChatMessage } from '../engine/chatParser';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTIONS = [
  'What schemes are available for farmers?',
  'I am a student looking for scholarships',
  'Show housing schemes',
  'Pension for senior citizens',
  'Girl child education support',
  'Show all available schemes',
];

export default function ChatAssistantPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    createChatMessage('bot', `Hello! 👋 I'm your JanAI Scheme Assistant.\n\nI can help you find government schemes based on your needs. Try asking me about farming schemes, scholarships, pensions, housing, or any other type of government benefit.\n\nYou can also click on the suggestions below to get started!`)
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const message = text || input.trim();
    if (!message) return;

    const userMsg = createChatMessage('user', message);
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate typing delay
    setTimeout(() => {
      const { response, schemes } = parseChat(message);
      let fullResponse = response;
      if (schemes.length > 0) {
        fullResponse += '\n\n' + schemes.map(s => `${s.icon} **${s.name}** — ${s.benefitLabel}`).join('\n');
      }
      const botMsg = createChatMessage('bot', fullResponse, schemes);
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <PageWrapper>
      <div className="section-header" id="chat-header">
        <h1>{t('chat')}</h1>
        <p>Ask questions about government schemes in natural language</p>
      </div>

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {/* Chat Messages */}
        <div className="chat-container" style={{ minHeight: '400px', maxHeight: '500px' }}>
          <AnimatePresence>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                className={`chat-bubble ${msg.type}`}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px', fontSize: '0.75rem', opacity: 0.7 }}>
                  {msg.type === 'bot' ? <Bot size={14} /> : <User size={14} />}
                  {msg.type === 'bot' ? 'JanAI Assistant' : 'You'}
                </div>
                <div style={{ whiteSpace: 'pre-line' }}>
                  {msg.text.split('\n').map((line, i) => {
                    // Bold text processing
                    const parts = line.split(/\*\*(.*?)\*\*/g);
                    return (
                      <div key={i}>
                        {parts.map((part, j) =>
                          j % 2 === 1 ? <strong key={j}>{part}</strong> : <span key={j}>{part}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={chatEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div style={{ padding: '0 16px 12px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SUGGESTIONS.map((suggestion, i) => (
              <motion.button
                key={i}
                className="chip"
                style={{ cursor: 'pointer', border: '1px solid var(--border-medium)' }}
                onClick={() => handleSend(suggestion)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.05, borderColor: 'var(--primary)' }}
              >
                <Sparkles size={12} style={{ color: 'var(--primary-light)' }} />
                {suggestion}
              </motion.button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="chat-input-area">
          <input
            id="chat-input"
            className="form-input"
            placeholder={t('chatPlaceholder')}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={() => handleSend()} id="btn-send-chat">
            <Send size={18} />
          </button>
        </div>
      </div>
    </PageWrapper>
  );
}
