import React, { useState, useRef, useCallback } from 'react';

/**
 * ChatInput — text input area with send button and typing notification support.
 *
 * @param {{ onSend: (content: string) => Promise<void>, onTyping: () => void, disabled: boolean }} props
 */
export default function ChatInput({ onSend, onTyping, disabled }) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const typingTimerRef = useRef(null);
  const textareaRef = useRef(null);

  const handleChange = useCallback((e) => {
    setText(e.target.value);

    // Debounced typing notification
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      onTyping?.();
    }, 400);
  }, [onTyping]);

  const handleSend = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || sending || disabled) return;

    setSending(true);
    try {
      await onSend(trimmed);
      setText('');
      textareaRef.current?.focus();
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setSending(false);
    }
  }, [text, sending, disabled, onSend]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <div className="chat-input">
      <textarea
        ref={textareaRef}
        className="chat-input__textarea"
        placeholder={disabled ? 'Select a conversation to start chatting…' : 'Type a message… (Enter to send)'}
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled || sending}
        rows={1}
      />
      <button
        className={`chat-input__send ${sending ? 'chat-input__send--loading' : ''}`}
        onClick={handleSend}
        disabled={!text.trim() || disabled || sending}
        aria-label="Send message"
      >
        {sending ? (
          <svg className="spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="30" strokeDashoffset="10"/>
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}
