import { Component, input, signal, computed, ChangeDetectionStrategy, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContainerComponent } from '@demo/ui-layout';
import { ButtonComponent } from '@demo/ui-common';
import { Message } from '@demo/messaging';
import { AttendeeProfile } from '@demo/attendee';
import { fadeInOut, slideUp } from '@demo/util-animations';

@Component({
  selector: 'cc-chat-conversation',
  template: `
    <div class="chat-conversation">
      <div class="chat-header">
        <div class="chat-header-content">
          <button class="back-btn" (click)="onBack()">
            ← Back
          </button>
          
          <div class="participant-info">
            <img 
              [src]="participant().photo" 
              [alt]="participant().name"
              class="participant-avatar" 
            />
            <div class="participant-details">
              <h2 class="participant-name">{{ participant().name }}</h2>
              <p class="participant-status">Online now</p>
            </div>
          </div>

          <button class="options-btn" (click)="onOptions()">
            ⋮
          </button>
        </div>
      </div>

      <div class="messages-container" #messagesContainer>
        <div class="messages-list">
          @if (messages().length === 0) {
            <div class="empty-chat" @fadeInOut>
              <div class="empty-chat-content">
                <div class="match-celebration">🎉</div>
                <h3 class="match-title">You matched with {{ participant().name }}!</h3>
                <p class="match-subtitle">Start the conversation and make a connection.</p>
              </div>
            </div>
          } @else {
            @for (message of messages(); track message.id) {
              <div 
                class="message-wrapper"
                [class.own-message]="isOwnMessage(message)"
                @slideUp>
                
                <div class="message-bubble">
                  <p class="message-content">{{ message.content }}</p>
                  <div class="message-meta">
                    <span class="message-time">{{ formatTime(message.timestamp) }}</span>
                    @if (isOwnMessage(message)) {
                      <span class="message-status" [class]="'status-' + message.status">
                        @if (message.status === 'read') {
                          ✓✓
                        } @else if (message.status === 'delivered') {
                          ✓
                        } @else {
                          ⏱
                        }
                      </span>
                    }
                  </div>
                </div>
              </div>
            }
          }
        </div>
      </div>

      <div class="message-input-container">
        @if (showSuggestions()) {
          <div class="quick-suggestions" @slideUp>
            <h4 class="suggestions-title">Get the conversation started:</h4>
            <div class="suggestions-list">
              @for (suggestion of quickSuggestions(); track suggestion) {
                <button 
                  class="suggestion-btn"
                  (click)="sendSuggestion(suggestion)">
                  {{ suggestion }}
                </button>
              }
            </div>
          </div>
        }

        <div class="message-input-area">
          <div class="input-container">
            <input
              #messageInput
              type="text"
              placeholder="Type a message..."
              class="message-input"
              [(ngModel)]="newMessage"
              (keydown.enter)="sendMessage()"
              [disabled]="sending()"
            />
            
            <cc-button
              variant="primary"
              size="medium"
              [disabled]="!newMessage.trim() || sending()"
              (onClick)="sendMessage()">
              @if (sending()) {
                ⏳
              } @else {
                Send
              }
            </cc-button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chat-conversation {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background: #f8fafc;
    }

    .chat-header {
      background: white;
      border-bottom: 1px solid #e5e7eb;
      padding: 1rem;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .chat-header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 800px;
      margin: 0 auto;
    }

    .back-btn,
    .options-btn {
      background: none;
      border: none;
      font-size: 1rem;
      color: #3b82f6;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 0.375rem;
      transition: background-color 0.15s ease;
    }

    .back-btn:hover,
    .options-btn:hover {
      background-color: #f3f4f6;
    }

    .participant-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .participant-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .participant-name {
      font-size: 1rem;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .participant-status {
      font-size: 0.75rem;
      color: #22c55e;
      margin: 0;
    }

    .messages-container {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
    }

    .messages-list {
      max-width: 800px;
      margin: 0 auto;
      space-y: 1rem;
    }

    .empty-chat {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      text-align: center;
    }

    .empty-chat-content {
      max-width: 300px;
    }

    .match-celebration {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .match-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.5rem 0;
    }

    .match-subtitle {
      font-size: 1rem;
      color: #6b7280;
      margin: 0;
    }

    .message-wrapper {
      margin-bottom: 1rem;
      display: flex;
    }

    .message-wrapper.own-message {
      justify-content: flex-end;
    }

    .message-bubble {
      max-width: 70%;
      background: white;
      padding: 0.75rem 1rem;
      border-radius: 1rem;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    .own-message .message-bubble {
      background: #3b82f6;
      color: white;
    }

    .message-content {
      font-size: 1rem;
      line-height: 1.5;
      margin: 0 0 0.25rem 0;
    }

    .message-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .message-time {
      font-size: 0.75rem;
      opacity: 0.7;
    }

    .message-status {
      font-size: 0.75rem;
    }

    .status-read {
      color: #22c55e;
    }

    .status-delivered {
      color: #94a3b8;
    }

    .status-sending {
      color: #f59e0b;
    }

    .message-input-container {
      background: white;
      border-top: 1px solid #e5e7eb;
      padding: 1rem;
    }

    .quick-suggestions {
      max-width: 800px;
      margin: 0 auto 1rem auto;
      padding-bottom: 1rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .suggestions-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: #6b7280;
      margin: 0 0 0.75rem 0;
    }

    .suggestions-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .suggestion-btn {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      color: #1e40af;
      padding: 0.5rem 1rem;
      border-radius: 1rem;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .suggestion-btn:hover {
      background: #dbeafe;
      border-color: #93c5fd;
    }

    .message-input-area {
      max-width: 800px;
      margin: 0 auto;
    }

    .input-container {
      display: flex;
      gap: 0.75rem;
      align-items: flex-end;
    }

    .message-input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 1px solid #d1d5db;
      border-radius: 1.5rem;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.15s ease;
    }

    .message-input:focus {
      border-color: #3b82f6;
    }

    .message-input:disabled {
      background-color: #f9fafb;
      opacity: 0.5;
    }

    @media (max-width: 640px) {
      .message-bubble {
        max-width: 85%;
      }

      .participant-name {
        font-size: 0.875rem;
      }

      .participant-status {
        font-size: 0.625rem;
      }
    }
  `],
  animations: [fadeInOut, slideUp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, ContainerComponent, ButtonComponent]
})
export class ChatConversationComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  participant = input.required<AttendeeProfile>();
  messages = input<Message[]>([]);
  currentUserId = input.required<string>();

  newMessage = '';
  private readonly _sending = signal(false);
  readonly sending = this._sending.asReadonly();

  private readonly _showSuggestions = signal(true);
  readonly showSuggestions = computed(() => 
    this._showSuggestions() && this.messages().length === 0
  );

  readonly quickSuggestions = signal([
    "Hi! Great to match with you at the conference! 👋",
    "I saw you're working on similar projects. Would love to chat!",
    "Your experience with [skill] looks interesting. Tell me more?",
    "Are you attending the networking session tonight?"
  ]);

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  isOwnMessage(message: Message): boolean {
    return message.senderId === this.currentUserId();
  }

  formatTime(timestamp: Date): string {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  sendMessage() {
    if (!this.newMessage.trim() || this.sending()) return;

    this._sending.set(true);
    
    // Simulate sending delay
    setTimeout(() => {
      console.log('Sending message:', this.newMessage);
      this.newMessage = '';
      this._sending.set(false);
      this._showSuggestions.set(false);
    }, 500);
  }

  sendSuggestion(suggestion: string) {
    this.newMessage = suggestion;
    this.sendMessage();
  }

  onBack() {
    console.log('Navigate back to chat list');
  }

  onOptions() {
    console.log('Show chat options');
  }

  private scrollToBottom() {
    if (this.messagesContainer) {
      const element = this.messagesContainer.nativeElement;
      element.scrollTop = element.scrollHeight;
    }
  }
}