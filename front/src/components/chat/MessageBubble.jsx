import React from 'react';

function formatTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * MessageBubble — renders a single chat message.
 *
 * @param {{ message: MessageDto, isMine: boolean }} props
 */
export default function MessageBubble({ message, isMine }) {
  return (
    <div className={`message-bubble ${isMine ? 'message-bubble--mine' : 'message-bubble--theirs'}`}>
      <div className="message-bubble__content">
        <p className="message-bubble__text">{message.content}</p>
        <div className="message-bubble__meta">
          <span className="message-bubble__time">{formatTime(message.createdAt)}</span>
          {isMine && (
            <span className="message-bubble__receipt" title={message.isRead ? 'Read' : 'Sent'}>
              {message.isRead ? (
                <svg width="14" height="10" viewBox="0 0 16 11" fill="none">
                  <path d="M1 5.5L5.5 10L15 1" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 5.5L9.5 10" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="14" height="10" viewBox="0 0 16 11" fill="none">
                  <path d="M1 5.5L5.5 10L15 1" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
