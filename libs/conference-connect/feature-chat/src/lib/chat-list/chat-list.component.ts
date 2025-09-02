import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContainerComponent } from '@demo/ui-layout';
import { BadgeComponent } from '@demo/ui-common';
import { ChatPreview } from '@demo/messaging';
import { fadeInOut } from '@demo/util-animations';

@Component({
  selector: 'cc-chat-list',
  template: `
    <cc-container [padded]="true">
      <div class="chat-list-header">
        <h1 class="page-title">Messages</h1>
        @if (totalUnreadCount() > 0) {
          <cc-badge variant="error">
            {{ totalUnreadCount() }} unread
          </cc-badge>
        }
      </div>

      @if (loading()) {
        <div class="loading-list">
          @for (_ of loadingItems; track $index) {
            <div class="chat-skeleton">
              <div class="skeleton-avatar"></div>
              <div class="skeleton-content">
                <div class="skeleton-line"></div>
                <div class="skeleton-line short"></div>
              </div>
              <div class="skeleton-time"></div>
            </div>
          }
        </div>
      } @else if (chatPreviews().length === 0) {
        <div class="empty-state" @fadeInOut>
          <div class="empty-icon">💬</div>
          <h2 class="empty-title">No Conversations Yet</h2>
          <p class="empty-text">
            Your conversations with matches will appear here.
            Start by matching with someone in the swipe section!
          </p>
        </div>
      } @else {
        <div class="chat-list">
          @for (chat of chatPreviews(); track chat.conversationId) {
            <div 
              class="chat-item"
              [class.unread]="chat.unreadCount > 0"
              (click)="openChat(chat)"
              @fadeInOut>
              
              <div class="chat-avatar-container">
                <img 
                  [src]="chat.participantPhoto" 
                  [alt]="chat.participantName"
                  class="chat-avatar"
                />
                @if (chat.isOnline) {
                  <div class="online-indicator"></div>
                }
              </div>

              <div class="chat-content">
                <div class="chat-header-row">
                  <h3 class="participant-name">{{ chat.participantName }}</h3>
                  <span class="last-message-time">{{ formatTime(chat.lastMessageTime) }}</span>
                </div>
                
                <div class="chat-preview-row">
                  <p class="last-message">{{ chat.lastMessageText }}</p>
                  @if (chat.unreadCount > 0) {
                    <cc-badge variant="error" class="unread-badge">
                      {{ chat.unreadCount }}
                    </cc-badge>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      }

      <div class="chat-stats" @fadeInOut>
        <div class="stat-item">
          <span class="stat-number">{{ activeChats() }}</span>
          <span class="stat-label">Active Chats</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ totalMessages() }}</span>
          <span class="stat-label">Messages</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ onlineContacts() }}</span>
          <span class="stat-label">Online Now</span>
        </div>
      </div>
    </cc-container>
  `,
  styles: [`
    .chat-list-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }

    .page-title {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      margin: 0;
    }

    .loading-list {
      space-y: 1rem;
    }

    .chat-skeleton {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
    }

    .skeleton-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
    }

    .skeleton-content {
      flex: 1;
    }

    .skeleton-line {
      height: 12px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
      border-radius: 6px;
      margin-bottom: 0.5rem;
    }

    .skeleton-line.short {
      width: 70%;
    }

    .skeleton-time {
      width: 60px;
      height: 12px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
      border-radius: 6px;
    }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .empty-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 1rem 0;
    }

    .empty-text {
      font-size: 1rem;
      color: #6b7280;
      margin: 0;
      max-width: 400px;
      margin: 0 auto;
      line-height: 1.5;
    }

    .chat-list {
      space-y: 0.5rem;
      margin-bottom: 2rem;
    }

    .chat-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .chat-item:hover {
      border-color: #3b82f6;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .chat-item.unread {
      background: #eff6ff;
      border-color: #3b82f6;
    }

    .chat-avatar-container {
      position: relative;
      flex-shrink: 0;
    }

    .chat-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
    }

    .online-indicator {
      position: absolute;
      bottom: 2px;
      right: 2px;
      width: 12px;
      height: 12px;
      background: #22c55e;
      border: 2px solid white;
      border-radius: 50%;
    }

    .chat-content {
      flex: 1;
      min-width: 0;
    }

    .chat-header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.25rem;
    }

    .participant-name {
      font-size: 1rem;
      font-weight: 600;
      color: #111827;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .last-message-time {
      font-size: 0.75rem;
      color: #6b7280;
      flex-shrink: 0;
    }

    .chat-preview-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .last-message {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      margin-right: 0.5rem;
    }

    .chat-item.unread .last-message {
      color: #374151;
      font-weight: 500;
    }

    .unread-badge {
      flex-shrink: 0;
      min-width: 20px;
      height: 20px;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .chat-stats {
      display: flex;
      justify-content: space-around;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.5rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 1.5rem;
      font-weight: 700;
      color: #3b82f6;
      margin-bottom: 0.25rem;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #6b7280;
      font-weight: 500;
    }
  `],
  animations: [fadeInOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ContainerComponent, BadgeComponent]
})
export class ChatListComponent {
  private readonly _loading = signal(true);
  readonly loading = this._loading.asReadonly();
  readonly loadingItems = Array(8).fill(null);

  // Mock data - in real app this would come from a service
  private readonly _chatPreviews = signal<ChatPreview[]>([
    {
      conversationId: 'conv-1',
      participantName: 'Sarah Chen',
      participantPhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b5ad?w=400&h=400&fit=crop&crop=face',
      lastMessageText: 'Thanks for the React tips! Really helpful 👍',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      unreadCount: 2,
      isOnline: true
    },
    {
      conversationId: 'conv-2',
      participantName: 'Marcus Johnson',
      participantPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      lastMessageText: 'Would love to discuss the microservices approach you mentioned',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      unreadCount: 0,
      isOnline: false
    },
    {
      conversationId: 'conv-3',
      participantName: 'Elena Rodriguez',
      participantPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      lastMessageText: 'The product strategy session was insightful!',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      unreadCount: 1,
      isOnline: true
    }
  ]);

  readonly chatPreviews = this._chatPreviews.asReadonly();

  readonly totalUnreadCount = computed(() =>
    this.chatPreviews().reduce((total, chat) => total + chat.unreadCount, 0)
  );

  readonly activeChats = computed(() => this.chatPreviews().length);

  readonly totalMessages = computed(() => 
    this.chatPreviews().length * 5 // Mock calculation
  );

  readonly onlineContacts = computed(() =>
    this.chatPreviews().filter(chat => chat.isOnline).length
  );

  constructor() {
    // Simulate loading delay
    setTimeout(() => {
      this._loading.set(false);
    }, 1000);
  }

  formatTime(timestamp: Date): string {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d`;
    
    return timestamp.toLocaleDateString();
  }

  openChat(chat: ChatPreview) {
    console.log('Open chat:', chat);
    // Navigate to conversation
  }
}