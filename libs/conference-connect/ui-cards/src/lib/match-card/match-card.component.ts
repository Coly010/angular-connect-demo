import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendeeProfile } from '@demo/attendee';
import { ButtonComponent } from '@demo/ui-common';

@Component({
  selector: 'cc-match-card',
  template: `
    <div class="match-card" (click)="onCardClick.emit(profile())">
      <div class="match-image">
        <img [src]="profile().photo" [alt]="profile().name" />
        @if (isNew()) {
          <div class="new-badge">NEW</div>
        }
      </div>
      
      <div class="match-info">
        <h4 class="match-name">{{ profile().name }}</h4>
        <p class="match-title">{{ profile().title }}</p>
        @if (lastMessageText()) {
          <p class="last-message">{{ lastMessageText() }}</p>
        } @else {
          <p class="match-prompt">Say hello!</p>
        }
      </div>

      @if (showActions()) {
        <div class="match-actions" (click)="$event.stopPropagation()">
          <cc-button 
            variant="primary" 
            size="small"
            (onClick)="onMessage.emit(profile())">
            Message
          </cc-button>
        </div>
      }
    </div>
  `,
  styles: [`
    .match-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .match-card:hover {
      border-color: #3b82f6;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .match-image {
      position: relative;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
    }

    .match-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .new-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      background: #ef4444;
      color: white;
      font-size: 0.625rem;
      font-weight: 700;
      padding: 0.125rem 0.375rem;
      border-radius: 0.25rem;
      text-transform: uppercase;
      letter-spacing: 0.025em;
    }

    .match-info {
      flex: 1;
      min-width: 0;
    }

    .match-name {
      font-size: 1rem;
      font-weight: 600;
      color: #111827;
      margin: 0 0 0.25rem 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .match-title {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0 0 0.25rem 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .last-message {
      font-size: 0.75rem;
      color: #374151;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .match-prompt {
      font-size: 0.75rem;
      color: #3b82f6;
      margin: 0;
      font-style: italic;
    }

    .match-actions {
      flex-shrink: 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ButtonComponent]
})
export class MatchCardComponent {
  profile = input.required<AttendeeProfile>();
  isNew = input(false);
  lastMessageText = input<string | null>(null);
  showActions = input(true);
  
  onCardClick = output<AttendeeProfile>();
  onMessage = output<AttendeeProfile>();
}