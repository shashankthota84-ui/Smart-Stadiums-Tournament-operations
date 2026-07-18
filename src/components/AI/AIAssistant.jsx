import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import '../../styles/global.css';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Stadium Assistant. How can I help you manage SmartArena today?' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const suggestions = [
    { label: 'Seating Assistance', query: 'Help me find my seat.' },
    { label: 'Parking Space', query: 'Where can I park?' },
    { label: 'Match Schedule', query: 'What is the match schedule?' },
    { label: 'Ticket Information', query: 'Show ticket details.' },
    { label: 'Stadium Navigation', query: 'How do I navigate the venue?' },
    { label: 'Weather Telemetry', query: 'What is the weather outlook?' }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let aiText = "Analyzing SmartArena systems. ";
      const cleanText = text.toLowerCase();

      if (cleanText.includes('seat')) {
        aiText = "SmartArena seating stands are divided into North, South, East, and West zones. Let me know your ticket block for direct gate routing.";
      } else if (cleanText.includes('park')) {
        aiText = "VIP parking is in Lot Alpha. General parking is in Lot Beta, which is currently 81% occupied.";
      } else if (cleanText.includes('schedule') || cleanText.includes('match')) {
        aiText = "Ongoing match is Titan FC vs Apex United (74m). Next match is Nebula City vs Zenith Rovers today at 21:00.";
      } else if (cleanText.includes('ticket')) {
        aiText = "Smart Passes can be checked at the Ticket Desk. Currently, 2 tickets are scanned and 1 has been blocked for duplicate fraud risk.";
      } else if (cleanText.includes('navigat') || cleanText.includes('venue')) {
        aiText = "First-aid bays are in Sector 2, food stalls are in East/West corridors, and the control hub is in Sector 4.";
      } else if (cleanText.includes('weather') || cleanText.includes('rain')) {
        aiText = "Current conditions are 27°C and partly cloudy. Rain risk is 15%. Retractable roof remains open.";
      } else {
        aiText += "Normal operational indices recorded. Let me know if you need parking, schedules, or ticketing help.";
      }
      setMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
    }, 800);
  };;

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999 }}>
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)',
            transition: 'var(--transition-fast)'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <MessageSquare size={26} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-card" style={{
          width: '360px',
          height: '480px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden',
          padding: 0,
          border: '1px solid var(--border-color)',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1E293B, #0F172A)',
            padding: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: 'rgba(37, 99, 235, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--secondary)'
              }}>
                <Sparkles size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Arena Assistant</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>AI Active</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  alignSelf: msg.sender === 'ai' ? 'flex-start' : 'flex-end',
                  maxWidth: '80%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '0.85rem',
                  backgroundColor: msg.sender === 'ai' ? 'rgba(255,255,255,0.04)' : 'var(--primary)',
                  border: msg.sender === 'ai' ? '1px solid var(--border-color)' : 'none',
                  color: '#fff',
                  lineHeight: '1.4'
                }}
              >
                {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Suggestions */}
          <div style={{
            padding: '8px 12px',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            backgroundColor: 'rgba(0,0,0,0.1)',
            borderTop: '1px solid var(--border-color)'
          }}>
            {suggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sug.query)}
                style={{
                  fontSize: '0.75rem',
                  padding: '6px 10px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-color)',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }}
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            style={{
              padding: '12px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              gap: '8px',
              backgroundColor: '#111827'
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Arena AI..."
              style={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '8px 12px',
                color: 'white',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--primary)',
                border: 'none',
                borderRadius: '8px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
