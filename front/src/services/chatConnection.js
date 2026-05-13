import { HubConnectionBuilder, LogLevel, HubConnectionState } from '@microsoft/signalr';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://localhost:7026';

/**
 * Creates and configures a SignalR connection for the chat hub.
 * Handles JWT authentication, auto-reconnect, and logging.
 */
export function createChatConnection() {
  const token = localStorage.getItem('token');

  const connection = new HubConnectionBuilder()
    .withUrl(`${BASE_URL}/chatHub`, {
      accessTokenFactory: () => localStorage.getItem('token') || '',
    })
    .withAutomaticReconnect([0, 2000, 5000, 10000, 15000, 30000])
    .configureLogging(LogLevel.Warning)
    .build();

  return connection;
}

export { HubConnectionState };
