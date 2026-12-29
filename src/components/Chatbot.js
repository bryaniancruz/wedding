import React, { useEffect, useRef, useState } from 'react';
import './Chatbot.css';

const quickQuestions = ['Who is the bride?', 'Who is the groom?', 'When is the wedding?', 'How do I RSVP?'];

const CoupleBearIcon = ({ compact = false }) => (
  <svg
    className={compact ? 'couple-bear-icon couple-bear-icon--compact' : 'couple-bear-icon'}
    viewBox="0 0 96 64"
    aria-hidden="true"
  >
    <g className="couple-bear couple-bear--one">
      <circle className="bear-ear" cx="18" cy="17" r="10" />
      <circle className="bear-ear" cx="46" cy="17" r="10" />
      <circle className="bear-head" cx="32" cy="31" r="23" />
      <ellipse className="bear-muzzle" cx="32" cy="37" rx="13" ry="10" />
      <circle className="bear-eye" cx="24" cy="29" r="2.5" />
      <circle className="bear-eye" cx="40" cy="29" r="2.5" />
      <circle className="bear-nose" cx="32" cy="35" r="3" />
      <path className="bear-mouth" d="M32 38v3m0 0c-3 0-5-2-5-4m5 4c3 0 5-2 5-4" />
      <ellipse className="bear-paw" cx="18" cy="48" rx="7" ry="9" />
      <ellipse className="bear-paw" cx="46" cy="48" rx="7" ry="9" />
    </g>
    <g transform="translate(32 0)">
      <g className="couple-bear couple-bear--two">
        <circle className="bear-ear" cx="18" cy="17" r="10" />
        <circle className="bear-ear" cx="46" cy="17" r="10" />
        <circle className="bear-head" cx="32" cy="31" r="23" />
        <ellipse className="bear-muzzle" cx="32" cy="37" rx="13" ry="10" />
        <circle className="bear-eye" cx="24" cy="29" r="2.5" />
        <circle className="bear-eye" cx="40" cy="29" r="2.5" />
        <circle className="bear-nose" cx="32" cy="35" r="3" />
        <path className="bear-mouth" d="M32 38v3m0 0c-3 0-5-2-5-4m5 4c3 0 5-2 5-4" />
        <ellipse className="bear-paw" cx="18" cy="48" rx="7" ry="9" />
        <ellipse className="bear-paw" cx="46" cy="48" rx="7" ry="9" />
      </g>
    </g>
  </svg>
);

const getAnswer = (question) => {
  const text = question.toLowerCase();  
  if (text.includes('bride') || text.includes('brides') || text.includes('her name')) {
    return 'The bride is Remelyn Doroja.';
  }
  if (text.includes('groom') || text.includes('grooms') || text.includes('his name')) {
    return 'The groom is Bryan Ian Cruz.';
  }
  if (text.includes('couple') || text.includes('both') || text.includes('names') || text.includes('who is getting married')) {
    return 'The couple getting married is Remelyn and Bryan.';
  }
  if (text.includes('rsvp') || text.includes('attend') || text.includes('invite')) {
    return 'Please use the RSVP form on the invitation page. Enter your name, contact number, and whether you can attend.';
  }
  if (text.includes('wear') || text.includes('dress') || text.includes('attire') || text.includes('color')) {
    return 'Garden formal attire is requested. Suggested colors include dusty rose, mauve, terracotta, rose gold, and plum.';
  }
  if (text.includes('reception') || text.includes('party')) {
    return 'The reception begins at 5:00 PM at Stalla Suites Events Place.';
  }
  if (text.includes('ceremony') || text.includes('church') || text.includes('where') || text.includes('location') || text.includes('venue')) {
    return 'The ceremony starts at 3:30 PM at Sta. Rita de Cascia Parish (Diocese of Cubao). The reception follows at Stalla Suites Events Place.';
  }
  if (text.includes('when') || text.includes('date') || text.includes('time') || text.includes('schedule')) {
    return 'Remelyn and Bryan are getting married on Saturday, September 11, 2027. The ceremony is at 3:30 PM and the reception is at 5:00 PM.';
  }
  if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
    return 'Hello! I can help with the wedding date, venues, attire, and RSVP.';
  }
  return 'I can help with the wedding date and time, ceremony and reception locations, attire, or RSVP. Try asking one of those questions.';
};

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: 'Welcome! Ask me about the wedding details.',
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (value) => {
    const text = value.trim();
    if (!text) return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), from: 'user', text },
      { id: Date.now() + 1, from: 'bot', text: getAnswer(text) },
    ]);
    setInput('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="chatbot" aria-live="polite">
      {open && (
        <section className="chatbot-panel" aria-label="Wedding assistant">
          <header className="chatbot-header">
            <div className="chatbot-identity">
              <CoupleBearIcon />
              <div>
                <strong>Reception Desk</strong>
                <span><i /> HERE TO HELP</span>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div className={`chatbot-message-row ${message.from}`} key={message.id}>
                {message.from === 'bot' && <span className="chatbot-bot-avatar"><CoupleBearIcon compact /></span>}
                <div className={`chatbot-message ${message.from}`}>
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-prompts">
            {quickQuestions.map((question) => (
              <button type="button" key={question} onClick={() => sendMessage(question)}>
                {question}
              </button>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Ask the wedding assistant"
              placeholder="How can I help you?"
              autoFocus
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              <span>▶</span>
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close wedding assistant' : 'Open wedding assistant'}
        aria-expanded={open}
      >
        {open ? '×' : <CoupleBearIcon />}
      </button>
    </div>
  );
}

export default Chatbot;
