import React, { useState } from 'react';
import './WhatsAppWidget.css';

const WHATSAPP_NUMBER = '918728803063';
const DEFAULT_MESSAGE = 'Hi AB Brothers! I need help with insurance.';

function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  const handleSend = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="wa-widget">
      {isOpen && (
        <div className="wa-widget__chat">
          <div className="wa-widget__header">
            <div className="wa-widget__header-info">
              <div className="wa-widget__avatar">AB</div>
              <div>
                <p className="wa-widget__name">AB Brothers</p>
                <p className="wa-widget__status">Typically replies within minutes</p>
              </div>
            </div>
            <button className="wa-widget__close" onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="wa-widget__body">
            <div className="wa-widget__bubble">
              <p>Hello! 👋</p>
              <p>How can we help you with your insurance needs today?</p>
            </div>
          </div>
          <div className="wa-widget__footer">
            <input
              type="text"
              className="wa-widget__input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
            />
            <button className="wa-widget__send" onClick={handleSend}>
              ➤
            </button>
          </div>
        </div>
      )}
      <button
        className={`wa-widget__fab ${isOpen ? 'wa-widget__fab--active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <span className="wa-widget__fab-icon">✕</span>
        ) : (
          <svg className="wa-widget__fab-icon" viewBox="0 0 32 32" fill="white" width="28" height="28">
            <path d="M16.004 0C7.176 0 .002 7.174.002 16.002c0 2.823.737 5.576 2.137 8.002L.004 32l8.186-2.082A15.93 15.93 0 0 0 16.004 32C24.83 32 32 24.826 32 16.002 32 7.174 24.83 0 16.004 0zm0 29.317a13.27 13.27 0 0 1-7.076-2.034l-.508-.3-5.27 1.34 1.4-5.114-.332-.527a13.22 13.22 0 0 1-2.034-7.076c0-7.342 5.976-13.318 13.32-13.318 7.342 0 13.314 5.976 13.314 13.318 0 7.342-5.972 13.318-13.314 13.318v-.607zm7.304-9.97c-.4-.2-2.37-1.17-2.738-1.302-.37-.134-.638-.2-.906.2s-1.04 1.302-1.274 1.57-.47.3-.87.1c-.4-.2-1.69-.623-3.22-1.988-1.19-1.062-1.994-2.374-2.228-2.774-.234-.4-.024-.616.176-.814.18-.18.4-.47.6-.704.198-.234.264-.4.396-.668.134-.268.068-.502-.034-.704-.1-.2-.906-2.184-1.24-2.99-.328-.788-.66-.682-.906-.694l-.774-.012c-.268 0-.704.1-1.072.502-.37.4-1.41 1.376-1.41 3.358 0 1.982 1.444 3.896 1.644 4.164.2.268 2.838 4.33 6.878 6.072.962.414 1.712.662 2.298.848.966.306 1.844.262 2.538.16.774-.116 2.37-.97 2.704-1.906.334-.936.334-1.738.234-1.906-.1-.168-.368-.268-.77-.468z"/>
          </svg>
        )}
      </button>
    </div>
  );
}

export default WhatsAppWidget;
