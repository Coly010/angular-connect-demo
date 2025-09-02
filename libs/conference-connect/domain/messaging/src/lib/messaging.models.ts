import { MessageType, MessageStatus } from './messaging.types';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: MessageType;
  status: MessageStatus;
  timestamp: Date;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  matchId: string;
  participants: string[];
  lastMessage?: Message;
  lastActivity: Date;
  isActive: boolean;
  unreadCount: number;
}

export interface ChatPreview {
  conversationId: string;
  participantName: string;
  participantPhoto: string;
  lastMessageText: string;
  lastMessageTime: Date;
  unreadCount: number;
  isOnline: boolean;
}