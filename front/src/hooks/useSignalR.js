import { useEffect, useRef, useCallback } from 'react';
import { HubConnectionState } from '@microsoft/signalr';
import { createChatConnection } from '../services/chatConnection';
import { useChatContext, CHAT_ACTIONS } from '../context/ChatContext';

/**
 * useSignalR — manages the SignalR connection lifecycle.
 * Call this once at the Chat page level.
 *
 * @returns {{ connection, startConversation, joinConversation, sendMessage }}
 */
export function useSignalR() {
  const { dispatch } = useChatContext();
  const connectionRef = useRef(null);

  // ── Register event handlers ────────────────────────────────────────────
  const registerHandlers = useCallback((conn) => {
    conn.on('ReceiveMessage', (message) => {
      dispatch({
        type: CHAT_ACTIONS.APPEND_MESSAGE,
        payload: { conversationId: message.conversationId, message },
      });
    });

    conn.on('UserTyping', ({ conversationId, userId }) => {
      dispatch({ type: CHAT_ACTIONS.SET_TYPING, payload: { conversationId, userId } });
      // Auto-clear typing after 3 seconds
      setTimeout(() => {
        dispatch({ type: CHAT_ACTIONS.CLEAR_TYPING, payload: { conversationId, userId } });
      }, 3000);
    });

    conn.on('MessageSeen', ({ conversationId, messageId }) => {
      dispatch({ type: CHAT_ACTIONS.MARK_READ, payload: { conversationId, messageId } });
    });

    conn.onreconnecting(() => {
      dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'reconnecting' });
    });

    conn.onreconnected(() => {
      dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'connected' });
    });

    conn.onclose(() => {
      dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'disconnected' });
    });
  }, [dispatch]);

  // ── Start connection on mount ─────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const conn = createChatConnection();
    connectionRef.current = conn;
    registerHandlers(conn);

    dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'connecting' });

    conn.start()
      .then(() => {
        dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'connected' });
      })
      .catch((err) => {
        console.error('[SignalR] Connection failed:', err);
        dispatch({ type: CHAT_ACTIONS.SET_CONNECTION_STATUS, payload: 'disconnected' });
      });

    return () => {
      conn.stop();
    };
  }, [dispatch, registerHandlers]);

  // ── Hub Method Wrappers ───────────────────────────────────────────────

  const startConversation = useCallback(async (providerId) => {
    const conn = connectionRef.current;
    if (!conn || conn.state !== HubConnectionState.Connected) return null;
    try {
      const conversationId = await conn.invoke('StartConversation', providerId);
      return conversationId;
    } catch (err) {
      console.error('[SignalR] StartConversation error:', err);
      return null;
    }
  }, []);

  const joinConversation = useCallback(async (conversationId) => {
    const conn = connectionRef.current;
    if (!conn || conn.state !== HubConnectionState.Connected) return;
    try {
      await conn.invoke('JoinConversation', conversationId);
    } catch (err) {
      console.error('[SignalR] JoinConversation error:', err);
    }
  }, []);

  const sendMessage = useCallback(async (conversationId, receiverId, content) => {
    const conn = connectionRef.current;
    if (!conn || conn.state !== HubConnectionState.Connected) return;
    try {
      await conn.invoke('SendMessage', conversationId, receiverId, content);
    } catch (err) {
      console.error('[SignalR] SendMessage error:', err);
      throw err;
    }
  }, []);

  const notifyTyping = useCallback(async (conversationId) => {
    const conn = connectionRef.current;
    if (!conn || conn.state !== HubConnectionState.Connected) return;
    try {
      await conn.invoke('UserTyping', conversationId);
    } catch {
      // silent — typing notification is best-effort
    }
  }, []);

  return {
    connection: connectionRef.current,
    startConversation,
    joinConversation,
    sendMessage,
    notifyTyping,
  };
}
