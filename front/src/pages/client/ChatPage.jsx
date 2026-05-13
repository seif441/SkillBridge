import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChatProvider } from '../../context/ChatContext';
import { useSignalR } from '../../hooks/useSignalR';
import { useConversations } from '../../hooks/useConversations';
import { useChatContext, CHAT_ACTIONS } from '../../context/ChatContext';
import ConversationSidebar from '../../components/chat/ConversationSidebar';
import MessageWindow from '../../components/chat/MessageWindow';
import Navbar from '../../components/layout/Navbar';

/**
 * Inner component — has access to ChatContext and can read query params.
 */
function ChatInner() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { startConversation, joinConversation, sendMessage, notifyTyping } = useSignalR();
  const { fetchConversations, fetchMessages, selectConversation } = useConversations();
  const { state } = useChatContext();
  const [initialized, setInitialized] = useState(false);

  // ── Auth guard ────────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  // ── On mount: load conversations, then handle ?providerId ─────────────
  useEffect(() => {
    if (initialized) return;

    const init = async () => {
      // 1. Load all existing conversations from REST
      await fetchConversations();

      // 2. If ?providerId=X in URL, start/resume that conversation
      const providerIdParam = searchParams.get('providerId');
      if (providerIdParam) {
        const providerId = parseInt(providerIdParam, 10);
        if (!isNaN(providerId)) {
          // Wait for SignalR to be connected (retry loop)
          const conversationId = await waitForConnectionAndStart(startConversation, providerId);
          if (conversationId) {
            // Re-fetch to get the new conversation in the sidebar
            await fetchConversations();
            selectConversation(conversationId);
            await fetchMessages(conversationId);
            await joinConversation(conversationId);
          }
        }
      }

      setInitialized(true);
    };

    init();
  }, [initialized, searchParams, fetchConversations, startConversation,
      selectConversation, fetchMessages, joinConversation]);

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
 * Retries startConversation until SignalR is connected (max ~5 seconds).
 */
async function waitForConnectionAndStart(startConversation, providerId, maxRetries = 10) {
  for (let i = 0; i < maxRetries; i++) {
    const result = await startConversation(providerId);
    if (result !== null) return result;
    // Wait 500ms between retries
    await new Promise(res => setTimeout(res, 500));
  }
  console.warn('[Chat] Could not start conversation: SignalR not connected after retries.');
  return null;
}

/**
 * ChatPage — wraps everything in ChatProvider so context is available.
 */
export default function ChatPage() {
  return (
    <ChatProvider>
      <ChatInner />
    </ChatProvider>
  );
}
