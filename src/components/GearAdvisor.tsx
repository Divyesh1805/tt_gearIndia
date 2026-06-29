'use client';

import { useChat } from '@ai-sdk/react';
import { Send, Bot, User, RefreshCw, Zap } from 'lucide-react';
import { useRef, useEffect } from 'react';

const suggestedPrompts = [
  'Budget ₹5,000 — beginner, all-round play',
  'Intermediate, aggressive looper, mid-distance',
  'What does Manika Batra use and why?',
  'Best rubber under ₹3,000 for heavy topspin',
  'Compare Butterfly Rozena vs Nittaku Fastarc G-1',
];

export default function GearAdvisor() {
  const { messages, input, setInput, handleSubmit, isLoading, reload } = useChat({
    api: '/api/advisor',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput?.(e.target.value);
  };
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div
      style={{
        maxWidth: 760,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 220px)',
        minHeight: 500,
      }}
    >
      {/* Chat Window */}
      <div
        className="glass-card"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          marginBottom: 16,
          borderRadius: 20,
        }}
      >
        {/* Welcome */}
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🤖</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>
              Meet <span className="gradient-text">GearGuru AI</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.7 }}>
              Your personal table tennis equipment advisor.<br />
              Powered by Groq LLaMA 3.3 with Google Gemini fallback.
            </p>

            {/* Suggested Prompts */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  id={`prompt-${prompt.substring(0, 20).replace(/\s+/g, '-')}`}
                  onClick={() => {
                    setInput?.(prompt);
                  }}
                  style={{
                    background: 'rgba(249,115,22,0.08)',
                    border: '1px solid rgba(249,115,22,0.2)',
                    borderRadius: 999,
                    padding: '8px 16px',
                    color: 'var(--text-secondary)',
                    fontSize: 12,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-orange)';
                    e.currentTarget.style.color = 'var(--accent-orange-light)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(249,115,22,0.2)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            {/* Role label */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 6,
                fontSize: 12,
                color: 'var(--text-muted)',
              }}
            >
              {msg.role === 'user' ? (
                <>
                  You <User size={12} />
                </>
              ) : (
                <>
                  <Bot size={12} style={{ color: 'var(--accent-orange)' }} /> GearGuru AI
                </>
              )}
            </div>

            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
              {/* Render newlines */}
              {msg.content.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < msg.content.split('\n').length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <div className="chat-bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={14} style={{ color: 'var(--accent-orange)', animation: 'pulse 1s infinite' }} />
              <span style={{ color: 'var(--text-muted)' }}>Thinking</span>
              <span className="cursor" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', gap: 10 }}
        id="advisor-chat-form"
      >
        <input
          id="advisor-input"
          value={input || ''}
          onChange={handleInputChange}
          placeholder="Ask about equipment, budget, playstyle…"
          className="search-input"
          style={{ flex: 1 }}
          disabled={isLoading}
          aria-label="Chat with GearGuru AI"
        />
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => reload()}
            className="btn-secondary"
            style={{ padding: '0 16px' }}
            title="Regenerate last response"
            id="advisor-reload-btn"
          >
            <RefreshCw size={16} />
          </button>
        )}
        <button
          type="submit"
          className="btn-primary"
          disabled={isLoading || !input || !input.trim()}
          style={{ padding: '0 20px' }}
          id="advisor-send-btn"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
