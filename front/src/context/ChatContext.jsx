import React, { createContext, useContext, useReducer, useCallback } from 'react';

// ── Initial State ────────────────────────────────────────────────────────────
const initialState = {
  conversations: [],       // ConversationDto[]
  activeConversationId: null,
  messages: {},            // { [conversationId]: MessageDto[] }
  typingUsers: {},         // { [conversationId]: Set<userId> }
  connectionStatus: 'disconnected', // 'connecting' | 'connected' | 'reconnecting' | 'disconnected'
  loading: {
    conversations: false,
    messages: false,
  },
  error: null,
};

// ── Action Types ─────────────────────────────────────────────────────────────
export const CHAT_ACTIONS = {
  SET_CONNECTION_STATUS: 'SET_CONNECTION_STATUS',
  SET_CONVERSATIONS: 'SET_CONVERSATIONS',
  SET_ACTIVE_CONVERSATION: 'SET_ACTIVE_CONVERSATION',
  SET_MESSAGES: 'SET_MESSAGES',
  APPEND_MESSAGE: 'APPEND_MESSAGE',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_TYPING: 'SET_TYPING',
  CLEAR_TYPING: 'CLEAR_TYPING',
  MARK_READ: 'MARK_READ',
};

// ── Reducer ──────────────────────────────────────────────────────────────────
function chatReducer(state, action) {
  switch (action.type) {
    case CHAT_ACTIONS.SET_CONNECTION_STATUS:
      return { ...state, connectionStatus: action.payload };

    case CHAT_ACTIONS.SET_CONVERSATIONS:
      return { ...state, conversations: action.payload };

    case CHAT_ACTIONS.SET_ACTIVE_CONVERSATION:
      return { ...state, activeConversationId: action.payload };

    case CHAT_ACTIONS.SET_MESSAGES:
      return {
        ...state,
        messages: { ...state.messages, [action.payload.conversationId]: action.payload.messages },
      };

    case CHAT_ACTIONS.APPEND_MESSAGE: {
      const { conversationId, message } = action.payload;
      const existing = state.messages[conversationId] || [];
      // Prevent duplicates by id
      if (existing.some(m => m.id === message.id)) return state;
      return {
        ...state,
        messages: { ...state.messages, [conversationId]: [...existing, message] },
      };
    }

    case CHAT_ACTIONS.SET_LOADING:
      return { ...state, loading: { ...state.loading, ...action.payload } };

    case CHAT_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    case CHAT_ACTIONS.SET_TYPING: {
      const { conversationId, userId } = action.payload;
      const current = new Set(state.typingUsers[conversationId]);
      current.add(userId);
      return { ...state, typingUsers: { ...state.typingUsers, [conversationId]: current } };
    }

    case CHAT_ACTIONS.CLEAR_TYPING: {
      const { conversationId, userId } = action.payload;
      const current = new Set(state.typingUsers[conversationId]);
      current.delete(userId);
      return { ...state, typingUsers: { ...state.typingUsers, [conversationId]: current } };
    }

    case CHAT_ACTIONS.MARK_READ: {
      const { conversationId, messageId } = action.payload;
      const msgs = (state.messages[conversationId] || []).map(m =>
        m.id === messageId ? { ...m, isRead: true } : m
      );
      return { ...state, messages: { ...state.messages, [conversationId]: msgs } };
    }

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────────────────────
const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const dispatchAction = useCallback((type, payload) => {
    dispatch({ type, payload });
  }, []);

  return (
    <ChatContext.Provider value={{ state, dispatch, dispatchAction }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatContext must be used inside <ChatProvider>');
  return ctx;
}
