import { useCallback } from 'react';
import apiClient from '../services/api';
import { useChatContext, CHAT_ACTIONS } from '../context/ChatContext';

/**
 * useConversations — loads conversation list and message history from REST API.
 */
export function useConversations() {
  const { state, dispatch } = useChatContext();

  const fetchConversations = useCallback(async () => {
    dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: { conversations: true } });
    try {
      const res = await apiClient.get('/api/Conversation/my');
      dispatch({ type: CHAT_ACTIONS.SET_CONVERSATIONS, payload: res.data });
    } catch (err) {
      console.error('Failed to load conversations:', err);
      dispatch({ type: CHAT_ACTIONS.SET_ERROR, payload: 'Failed to load conversations.' });
    } finally {
      dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: { conversations: false } });
    }
  }, [dispatch]);

  const fetchMessages = useCallback(async (conversationId) => {
    dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: { messages: true } });
    try {
      const res = await apiClient.get(`/api/Conversation/${conversationId}/messages`);
      dispatch({
        type: CHAT_ACTIONS.SET_MESSAGES,
        payload: { conversationId, messages: res.data },
      });
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      dispatch({ type: CHAT_ACTIONS.SET_LOADING, payload: { messages: false } });
    }
  }, [dispatch]);

  const selectConversation = useCallback((conversationId) => {
    dispatch({ type: CHAT_ACTIONS.SET_ACTIVE_CONVERSATION, payload: conversationId });
  }, [dispatch]);

  return {
    conversations: state.conversations,
    activeConversationId: state.activeConversationId,
    loadingConversations: state.loading.conversations,
    fetchConversations,
    fetchMessages,
    selectConversation,
  };
}
