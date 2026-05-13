import React from 'react';
import { useChatContext } from '../../context/ChatContext';
import { useConversations } from '../../hooks/useConversations';
import { jwtDecode } from 'jwt-decode';

function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function getOtherParty(conversation, myId) {
  if (conversation.clientId === myId) {
    return { name: conversation.providerName, id: conversation.providerId };
  }
  return { name: conversation.clientName, id: conversation.clientId };
}

/**
 * ConversationSidebar — lists all conversations for the authenticated user.
 */
export default function ConversationSidebar({ onSelect, joinConversation }) {
  const { state } = useChatContext();
  const { selectConversation, fetchMessages } = useConversations();
  const { conversations, activeConversationId, loading, connectionStatus } = state;

  const myId = (() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;
      const decoded = jwtDecode(token);
      return parseInt(decoded.nameid || decoded.sub, 10);
    } catch { return null; }
  })();

  const handleSelect = async (conv) => {
    selectConversation(conv.id);
    onSelect?.(conv);
    await fetchMessages(conv.id);
    await joinConversation(conv.id);
  };

  const statusColor = {
    connected: '#10B981',
    reconnecting: '#FCD34D',
    connecting: '#FCD34D',
    disconnected: '#EF4444',
  }[connectionStatus];

  return (
    <aside className="chat-sidebar">
      {/* Header */}
      <div className="chat-sidebar__header">
        <div className="chat-sidebar__title-row">
          <h2 className="chat-sidebar__title">Messages</h2>
          <span
            className="chat-sidebar__status-dot"
            style={{ background: statusColor }}
            title={connectionStatus}
          />
        </div>
        <p className="chat-sidebar__subtitle">
          {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* List */}
      <div className="chat-sidebar__list">
        {loading.conversations ? (
          <div className="chat-sidebar__loading">
            {[1, 2, 3].map(i => (
              <div key={i} className="chat-sidebar__skeleton">
                <div className="skeleton-avatar" />
                <div className="skeleton-lines">
                  <div className="skeleton-line skeleton-line--long" />
                  <div className="skeleton-line skeleton-line--short" />
                </div>
              </div>
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <div className="chat-sidebar__empty">
            <span className="chat-sidebar__empty-icon">💬</span>
            <p>No conversations yet.</p>
            <p className="chat-sidebar__empty-hint">
              Go to a provider's service and start a chat.
            </p>
          </div>
        ) : (
          conversations.map((conv) => {
            const other = getOtherParty(conv, myId);
            const isActive = conv.id === activeConversationId;
            return (
              <button
                key={conv.id}
                className={`chat-sidebar__item ${isActive ? 'chat-sidebar__item--active' : ''}`}
                onClick={() => handleSelect(conv)}
              >
                <div className="chat-sidebar__avatar">
                  {getInitials(other.name)}
                </div>
                <div className="chat-sidebar__info">
                  <span className="chat-sidebar__name">{other.name}</span>
                  <span className="chat-sidebar__preview">Click to view messages</span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
