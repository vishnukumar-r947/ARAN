import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertTriangle, ShieldCheck, HelpCircle, Trash2, RefreshCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useMachineData } from '../../context/MachineDataContext';
import { botResponses, getBotResponse } from '../../i18n/botKnowledge';

export default function MaintenanceChatbot({ machine }) {
  const { currentLang, t } = useLanguage();
  const { 
    selectedMachine, 
    machines = [], 
    safetyEvents = [], 
    maintenanceTickets = [], 
    stats = {} 
  } = useMachineData();
  
  const activeMachine = machine || selectedMachine;

  // Session context memory across multiple turns
  const sessionContextRef = useRef({
    lastMachineId: activeMachine?.id || 'PMP-03',
    lastMachineName: activeMachine?.name || 'Centrifugal Slurry Pump 03'
  });

  // Update session context when activeMachine changes from outside
  useEffect(() => {
    if (activeMachine) {
      sessionContextRef.current.lastMachineId = activeMachine.id;
      sessionContextRef.current.lastMachineName = activeMachine.name;
    }
  }, [activeMachine]);

  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      sender: 'bot',
      text: (botResponses[currentLang] || botResponses.en).greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Update initial greeting if language changes
  useEffect(() => {
    setMessages(prev => {
      if (prev.length <= 1) {
        return [
          {
            id: 'msg-1',
            sender: 'bot',
            text: (botResponses[currentLang] || botResponses.en).greeting,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ];
      }
      return prev;
    });
  }, [currentLang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    { label: "Machine Status Overview", query: "What is the current machine status?" },
    { label: "Which machines need maintenance?", query: "Which machines need maintenance?" },
    { label: "Worker Safety Alerts", query: "Is there any worker safety alert?" },
    { label: "CAM-03 Incident", query: "What happened in CAM-03?" },
    { label: "Machine 03 Warning Reason", query: "Why is Machine 03 showing a warning?" },
    { label: "What should I do now?", query: "What should I do now?" },
    { label: "What parts are required?", query: "What parts are required for CNC-01?" },
    { label: "Explain Vibration Warning", query: "What does vibration warning mean?" }
  ];

  const handleClearChat = () => {
    sessionContextRef.current = {
      lastMachineId: activeMachine?.id || 'PMP-03',
      lastMachineName: activeMachine?.name || 'Centrifugal Slurry Pump 03'
    };
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'bot',
        text: (botResponses[currentLang] || botResponses.en).greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSendMessage = (textToSend) => {
    const text = (textToSend !== undefined ? textToSend : inputValue).trim();
    if (!text || isTyping) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Build complete context packet for intent & entity extraction
    const contextPacket = {
      activeMachine,
      machines,
      safetyEvents,
      maintenanceTickets,
      stats,
      conversationHistory: [...messages, userMsg],
      sessionContext: sessionContextRef.current
    };

    setTimeout(() => {
      const reply = getBotResponse(text, currentLang, contextPacket);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 400);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="sentinel-card" style={{ display: 'flex', flexDirection: 'column', height: '580px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
      
      {/* Bot Header */}
      <div style={{
        padding: '0.85rem 1.1rem',
        borderBottom: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-surface-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px rgba(2, 132, 199, 0.4)'
          }}>
            <Bot style={{ width: '1.25rem', height: '1.25rem' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {t('botTitle', 'ARAN Intelligent Plant Assistant')}
              </h4>
              <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.1rem 0.4rem', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                ONLINE
              </span>
            </div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '0.15rem' }}>
              Conversational Telemetry Diagnostics • CCTV Safety & LOTO Advisor
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={handleClearChat}
            title="Clear Chat History"
            style={{
              padding: '0.35rem 0.65rem',
              borderRadius: '6px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <Trash2 style={{ width: '0.8rem', height: '0.8rem' }} />
            Clear
          </button>
          
          <span style={{ fontSize: '0.6875rem', fontWeight: 700, padding: '0.25rem 0.5rem', borderRadius: '6px', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
            {currentLang.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Safety Notice Banner */}
      <div style={{
        padding: '0.45rem 1rem',
        backgroundColor: 'var(--color-warning-bg)',
        borderBottom: '1px solid var(--color-warning-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.7rem',
        color: 'var(--color-warning)',
        fontWeight: 600
      }}>
        <AlertTriangle style={{ width: '0.85rem', height: '0.85rem', flexShrink: 0 }} />
        <span>{t('safetyWarningBot', 'SAFETY PROTOCOL: Always enforce Lockout-Tagout (LOTO) and personal protective equipment (PPE) before physical intervention.')}</span>
      </div>

      {/* Chat Messages Body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem',
        backgroundColor: 'var(--bg-main)'
      }}>
        {messages.map((m) => {
          const isBot = m.sender === 'bot';
          return (
            <div
              key={m.id}
              style={{
                display: 'flex',
                gap: '0.65rem',
                alignSelf: isBot ? 'flex-start' : 'flex-end',
                maxWidth: isBot ? '85%' : '75%',
                flexDirection: isBot ? 'row' : 'row-reverse'
              }}
            >
              {/* Avatar Icon */}
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: isBot ? 'var(--color-primary)' : 'var(--color-accent, #6366f1)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: 'var(--shadow-sm)'
              }}>
                {isBot ? <Bot style={{ width: '0.95rem', height: '0.95rem' }} /> : <User style={{ width: '0.95rem', height: '0.95rem' }} />}
              </div>

              {/* Message Bubble */}
              <div style={{
                padding: '0.85rem 1rem',
                borderRadius: isBot ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
                backgroundColor: isBot ? 'var(--bg-surface)' : 'var(--color-primary)',
                color: isBot ? 'var(--text-primary)' : '#ffffff',
                border: isBot ? '1px solid var(--border-color)' : 'none',
                boxShadow: isBot ? 'var(--shadow-sm)' : '0 4px 12px rgba(2, 132, 199, 0.25)',
                fontSize: '0.8125rem',
                lineHeight: 1.55,
                whiteSpace: 'pre-line',
                wordBreak: 'break-word'
              }}>
                <div style={{ margin: 0 }}>{m.text}</div>
                <span style={{
                  display: 'block',
                  fontSize: '0.625rem',
                  color: isBot ? 'var(--text-muted)' : 'rgba(255, 255, 255, 0.75)',
                  marginTop: '0.4rem',
                  textAlign: isBot ? 'left' : 'right'
                }}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Live Analyzing / Typing Indicator */}
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.65rem', alignSelf: 'flex-start', alignItems: 'center' }}>
            <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot style={{ width: '0.95rem', height: '0.95rem' }} />
            </div>
            <div style={{
              padding: '0.6rem 0.9rem',
              borderRadius: '4px 14px 14px 14px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Sparkles style={{ width: '0.85rem', height: '0.85rem', color: 'var(--color-primary)' }} />
              <span>ARAN Sentry analyzing live telemetry & plant knowledge...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Question Chips */}
      <div style={{
        padding: '0.5rem 0.85rem',
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-surface-subtle)',
        display: 'flex',
        gap: '0.4rem',
        overflowX: 'auto',
        whiteSpace: 'nowrap'
      }}>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(qp.query)}
            disabled={isTyping}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '9999px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              cursor: isTyping ? 'not-allowed' : 'pointer',
              flexShrink: 0,
              opacity: isTyping ? 0.6 : 1,
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={(e) => {
              if (!isTyping) {
                e.currentTarget.style.borderColor = 'var(--color-primary)';
                e.currentTarget.style.color = 'var(--color-primary)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isTyping) {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }
            }}
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Input Field with Multiline Shift+Enter Support */}
      <div style={{
        padding: '0.75rem',
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-surface)',
        display: 'flex',
        gap: '0.6rem',
        alignItems: 'flex-end'
      }}>
        <textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
          rows={1}
          placeholder={t('botInputPlaceholder', 'Ask about Machine 03 status, CAM-03 safety alerts, maintenance recommendations... (Enter to send, Shift+Enter for new line)')}
          className="sentinel-input"
          style={{
            flex: 1,
            fontSize: '0.8125rem',
            resize: 'none',
            minHeight: '38px',
            maxHeight: '100px',
            paddingTop: '0.5rem',
            paddingBottom: '0.5rem'
          }}
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputValue.trim() || isTyping}
          className="sentinel-btn-primary"
          style={{
            padding: '0.55rem 0.95rem',
            height: '38px',
            opacity: (!inputValue.trim() || isTyping) ? 0.5 : 1,
            cursor: (!inputValue.trim() || isTyping) ? 'not-allowed' : 'pointer'
          }}
        >
          <Send style={{ width: '1rem', height: '1rem' }} />
        </button>
      </div>
    </div>
  );
}

