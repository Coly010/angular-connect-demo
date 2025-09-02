import { Message, Conversation } from '@demo/messaging';

export const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    conversationId: 'conv-1',
    senderId: '1',
    content: 'Hi! I noticed we both work on React. Would love to chat about your experience with TypeScript integration.',
    type: 'text',
    status: 'read',
    timestamp: new Date('2024-01-15T10:30:00'),
    isRead: true
  },
  {
    id: '2',
    conversationId: 'conv-1',
    senderId: '2',
    content: 'Hello! Absolutely, I\'d be happy to share. TypeScript has been a game-changer for our team\'s productivity.',
    type: 'text',
    status: 'read',
    timestamp: new Date('2024-01-15T10:35:00'),
    isRead: true
  },
  {
    id: '3',
    conversationId: 'conv-1',
    senderId: '1',
    content: 'That\'s great to hear! Are you attending the React workshop tomorrow?',
    type: 'text',
    status: 'delivered',
    timestamp: new Date('2024-01-15T10:40:00'),
    isRead: false
  },
  {
    id: '4',
    conversationId: 'conv-2',
    senderId: '3',
    content: 'Great meeting you at the Product Management panel! Your insights on user research were spot on.',
    type: 'text',
    status: 'read',
    timestamp: new Date('2024-01-15T15:20:00'),
    isRead: true
  },
  {
    id: '5',
    conversationId: 'conv-2',
    senderId: '5',
    content: 'Thank you! I really enjoyed your questions about market validation. We should definitely connect.',
    type: 'text',
    status: 'read',
    timestamp: new Date('2024-01-15T15:25:00'),
    isRead: true
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    matchId: 'match-1',
    participants: ['1', '2'],
    lastMessage: MOCK_MESSAGES[2],
    lastActivity: new Date('2024-01-15T10:40:00'),
    isActive: true,
    unreadCount: 1
  },
  {
    id: 'conv-2',
    matchId: 'match-2',
    participants: ['3', '5'],
    lastMessage: MOCK_MESSAGES[4],
    lastActivity: new Date('2024-01-15T15:25:00'),
    isActive: true,
    unreadCount: 0
  }
];