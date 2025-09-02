import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from '@demo/ui-common';

@Component({
  selector: 'cc-header',
  template: `
    <header class="app-header">
      <div class="header-content">
        <div class="header-left">
          @if (showBack()) {
            <button class="back-btn" (click)="onBack.emit()">
              ← Back
            </button>
          } @else {
            <div class="logo">
              <span class="logo-text">ConferenceConnect</span>
            </div>
          }
        </div>

        <div class="header-center">
          @if (title()) {
            <h1 class="page-title">{{ title() }}</h1>
          }
        </div>

        <div class="header-right">
          @if (showProfile()) {
            <button class="profile-btn" (click)="onProfile.emit()">
              @if (userPhoto()) {
                <img [src]="userPhoto()" alt="Profile" class="profile-avatar" />
              } @else {
                <div class="profile-avatar-placeholder">
                  {{ userName()?.charAt(0) || 'U' }}
                </div>
              }
            </button>
          }

          @if (showNotifications()) {
            <button class="notification-btn" (click)="onNotifications.emit()">
              <span class="notification-icon">🔔</span>
              @if (notificationCount() > 0) {
                <cc-badge variant="error" class="notification-badge">
                  {{ notificationCount() }}
                </cc-badge>
              }
            </button>
          }

          @if (showSettings()) {
            <button class="settings-btn" (click)="onSettings.emit()">
              ⚙️
            </button>
          }
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      background: white;
      border-bottom: 1px solid #e5e7eb;
      position: sticky;
      top: 0;
      z-index: 50;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.5rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex: 1;
    }

    .header-right {
      justify-content: flex-end;
    }

    .header-center {
      flex: 2;
      text-align: center;
    }

    .logo {
      display: flex;
      align-items: center;
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: #3b82f6;
    }

    .back-btn {
      background: none;
      border: none;
      font-size: 1rem;
      font-weight: 500;
      color: #3b82f6;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 0.375rem;
      transition: background-color 0.15s ease;
    }

    .back-btn:hover {
      background-color: #f3f4f6;
    }

    .page-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .profile-btn,
    .notification-btn,
    .settings-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 0.375rem;
      transition: background-color 0.15s ease;
      position: relative;
    }

    .profile-btn:hover,
    .notification-btn:hover,
    .settings-btn:hover {
      background-color: #f3f4f6;
    }

    .profile-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }

    .profile-avatar-placeholder {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: #3b82f6;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .notification-icon {
      font-size: 1.25rem;
    }

    .notification-badge {
      position: absolute;
      top: 0;
      right: 0;
      transform: translate(25%, -25%);
    }

    .settings-btn {
      font-size: 1.25rem;
    }

    @media (max-width: 768px) {
      .header-content {
        padding: 1rem;
      }

      .logo-text {
        font-size: 1rem;
      }

      .header-left,
      .header-right {
        flex: 0.8;
      }

      .header-center {
        flex: 1.4;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, BadgeComponent]
})
export class HeaderComponent {
  title = input<string | null>(null);
  showBack = input(false);
  showProfile = input(true);
  showNotifications = input(true);
  showSettings = input(false);
  
  userName = input<string | null>(null);
  userPhoto = input<string | null>(null);
  notificationCount = input(0);
  
  onBack = output<void>();
  onProfile = output<void>();
  onNotifications = output<void>();
  onSettings = output<void>();
}