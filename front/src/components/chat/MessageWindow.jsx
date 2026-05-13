import React, { useEffect, useRef, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useChatContext } from '../../context/ChatContext';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function getOtherParty(conversation, myId) {
  if (!conversation) return { name: 'Unknown', id: null };
  if (conversation.clientId === myId) {
    return { name: conversation.providerName, id: conversation.providerId };
  }
  return { name: conversation.clientName, id: conversation.clientId };
}

/**
 * MessageWindow — displays messages for the active conversation and the chat input.
 */
export default function MessageWindow({ sendMessage, notifyTyping }) {
  const { state } = useChatContext();
  const { activeConversationId, conversations, messages, loading, typingUsers } = state;
  const bottomRef = useRef(null);

  const myId = (() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;
      const decoded = jwtDecode(token);
      return parseInt(decoded.nameid || decoded.sub, 10);
    } catch { return null; }
  })();

  const activeConv = conversations.find(c => c.id === activeConversationId);
  const otherParty = getOtherParty(activeConv, myId);
  const conversationMessages = messages[activeConversationId] || [];
  const typingSet = typingUsers[activeConversationId] || new Set();
  const isOtherTyping = typingSet.size > 0;

  // Auto-scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationMessages.length]);

  const handleSend = useCallback(async (content) => {
    if (!activeConversationId || !otherParty.id) return;
    await sendMessage(activeConversationId, otherParty.id, content);
  }, [activeConversationId, otherParty.id, sendMessage]);

  const handleTyping = useCallback(() => {
    if (activeConversationId) notifyTyping(activeConversationId);
  }, [activeConversationId, notifyTyping]);

  // ── Empty state: no conversation selected ────────────────────────────
  if (!activeConversationId) {
    return (
      <div className="message-window message-window--empty">
        <div className="message-window__placeholder">
          <div className="message-window__placeholder-icon">💬</div>
          <h3>Select a conversation</h3>
          <p>Choose a conversation from the left to start messaging.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-window">
      {/* Header */}
      <div className="message-window__header">
        <div className="message-window__avatar">
          {getInitials(otherParty.name)}
        </div>
        <div className="message-window__header-info">
          <h3 className="message-window__name">{otherParty.name}</h3>
          {isOtherTyping && (
            <span className="message-window__typing">typing…</span>
          )}
        </div>
      </div>

      {/* Messages list */}
      <div className="message-window__body">
        {loading.messages ? (
          <div className="message-window__loading">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className={`message-skeleton ${i % 2 === 0 ? 'message-skeleton--right' : ''}`}
              >
                <div className="message-skeleton__bubble" />
              </div>
            ))}
          </div>
        ) : conversationMessages.length === 0 ? (
          <div className="message-window__no-messages">
            <span>👋</span>
            <p>Say hello to <strong>{otherParty.name}</strong>!</p>
          </div>
        ) : (
          conversationMessages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isMine={msg.senderId === myId}
            />
          ))
        )}

        {/* Typing indicator */}
        {isOtherTyping && (
          <div className="typing-indicator">
            <span /><span /><span />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Chat input */}
      <ChatInput
        onSend={handleSend}
        onTyping={handleTyping}
        disabled={!activeConversationId}
      />
    </div>
  );
}
