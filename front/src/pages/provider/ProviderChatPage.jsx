import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChatProvider } from '../../context/ChatContext';
import { useSignalR } from '../../hooks/useSignalR';
import { useConversations } from '../../hooks/useConversations';
import { useChatContext } from '../../context/ChatContext';
import ConversationSidebar from '../../components/chat/ConversationSidebar';
import MessageWindow from '../../components/chat/MessageWindow';
import Navbar from '../../components/layout/Navbar';

/**
 * Inner component — has access to ChatContext.
 * For providers: loads all conversations (no auto-start, clients initiate).
 * If ?clientId=X is in the URL, auto-selects that conversation on load.
 */
function ProviderChatInner() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { joinConversation, sendMessage, notifyTyping } = useSignalR();
  const { fetchConversations, fetchMessages, selectConversation } = useConversations();
  const { state } = useChatContext();
  const [initialized, setInitialized] = useState(false);

  // ── Auth guard ──────────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  // ── On mount: load all conversations for this provider ──────────────────
  useEffect(() => {
    if (initialized) return;

    const init = async () => {
      // Load all existing conversations from REST API
      await fetchConversations();

      // If ?clientId=X is provided (coming from the order card),
      // find and auto-select that conversation
      const clientIdParam = searchParams.get('clientId');
      if (clientIdParam) {
        const clientId = parseInt(clientIdParam, 10);
        if (!isNaN(clientId)) {
          // Wait a tick for state to settle after fetchConversations
          setTimeout(() => {
            // Find conversation with this client
            const match = state.conversations.find(
              (c) =>
                c.clientId === clientId ||
                c.participantId === clientId ||
                c.otherUserId === clientId
            );
            if (match) {
              selectConversation(match.id);
              fetchMessages(match.id);
              joinConversation(match.id);
            }
          }, 300);
        }
      }

      setInitialized(true);
    };

    init();
  }, [initialized]);  // eslint-disable-line

  return (
    <>
      <Navbar />
      <div className="chat-page">
        <ConversationSidebar
          onSelect={() => {}}
          joinConversation={joinConversation}
        />
        <MessageWindow
          sendMessage={sendMessage}
          notifyTyping={notifyTyping}
        />
      </div>
    </>
  );
}

/**
 * ProviderChatPage — wraps everything in ChatProvider.
 * Route: /provider-chat
 */
export default function ProviderChatPage() {
  return (
    <ChatProvider>
      <ProviderChatInner />
    </ChatProvider>
  );
}
