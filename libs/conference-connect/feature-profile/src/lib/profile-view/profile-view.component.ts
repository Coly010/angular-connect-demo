import { Component, input, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContainerComponent } from '@demo/ui-layout';
import { TagComponent, ButtonComponent, BadgeComponent } from '@demo/ui-common';
import { AttendeeService } from '@demo/data-access-attendee';
import { AttendeeProfile } from '@demo/attendee';
import { fadeInOut, scaleInOut } from '@demo/util-animations';

@Component({
  selector: 'cc-profile-view',
  template: `
    <cc-container maxWidth="md" [padded]="true">
      <div class="profile-view" @fadeInOut>
        <div class="profile-header">
          <div class="profile-image-container">
            <img 
              [src]="profile().photo" 
              [alt]="profile().name"
              class="profile-image" 
            />
            @if (profile().distance) {
              <div class="distance-badge">
                {{ profile().distance }} km away
              </div>
            }
          </div>
          
          <div class="profile-basic-info">
            <h1 class="profile-name">{{ profile().name }}</h1>
            <p class="profile-title">{{ profile().title }}</p>
            <p class="profile-company">{{ profile().company }}</p>
            
            @if (profile().mutualConnections && profile().mutualConnections! > 0) {
              <div class="mutual-connections">
                <cc-badge variant="info">
                  {{ profile().mutualConnections }} mutual connections
                </cc-badge>
              </div>
            }
          </div>
        </div>

        <div class="profile-content">
          <section class="profile-section">
            <h2 class="section-title">About</h2>
            <p class="profile-bio">{{ profile().bio }}</p>
          </section>

          @if (profile().skills.length > 0) {
            <section class="profile-section" @scaleInOut>
              <h2 class="section-title">Skills & Expertise</h2>
              <div class="tags-grid">
                @for (skill of profile().skills; track skill) {
                  <cc-tag variant="skill">{{ skill }}</cc-tag>
                }
              </div>
            </section>
          }

          @if (profile().networkingGoals.length > 0) {
            <section class="profile-section" @scaleInOut>
              <h2 class="section-title">Networking Goals</h2>
              <div class="tags-grid">
                @for (goal of profile().networkingGoals; track goal) {
                  <cc-tag variant="goal">{{ goal }}</cc-tag>
                }
              </div>
            </section>
          }

          <section class="profile-section">
            <h2 class="section-title">Conference</h2>
            <div class="conference-info">
              <div class="conference-name">{{ profile().conference }}</div>
              <div class="conference-status">
                <cc-badge variant="success">Currently attending</cc-badge>
              </div>
            </div>
          </section>

          @if (profile().linkedIn) {
            <section class="profile-section">
              <h2 class="section-title">Connect</h2>
              <div class="connect-links">
                <a 
                  [href]="profile().linkedIn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="linkedin-link">
                  <span class="linkedin-icon">💼</span>
                  View LinkedIn Profile
                </a>
              </div>
            </section>
          }
        </div>

        @if (showActions()) {
          <div class="profile-actions" @slideUp>
            <cc-button 
              variant="outline" 
              size="large"
              (onClick)="onPass()">
              Pass
            </cc-button>
            
            <cc-button 
              variant="outline" 
              size="large"
              class="super-like-btn"
              (onClick)="onSuperLike()">
              Super Like ⭐
            </cc-button>
            
            <cc-button 
              variant="primary" 
              size="large"
              (onClick)="onLike()">
              Like ♥
            </cc-button>
          </div>
        }

        @if (isCurrentUser()) {
          <div class="edit-profile-section">
            <cc-button 
              variant="outline" 
              size="medium"
              (onClick)="onEdit()">
              Edit Profile
            </cc-button>
          </div>
        }
      </div>
    </cc-container>
  `,
  styles: [`
    .profile-view {
      max-width: 100%;
    }

    .profile-header {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2rem;
      align-items: flex-start;
    }

    .profile-image-container {
      position: relative;
      flex-shrink: 0;
    }

    .profile-image {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .distance-badge {
      position: absolute;
      bottom: 0;
      right: 0;
      background: #3b82f6;
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 500;
      border: 2px solid white;
    }

    .profile-basic-info {
      flex: 1;
    }

    .profile-name {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.5rem 0;
    }

    .profile-title {
      font-size: 1.125rem;
      font-weight: 500;
      color: #3b82f6;
      margin: 0 0 0.25rem 0;
    }

    .profile-company {
      font-size: 1rem;
      color: #6b7280;
      margin: 0 0 1rem 0;
    }

    .mutual-connections {
      margin-top: 0.75rem;
    }

    .profile-content {
      space-y: 2rem;
    }

    .profile-section {
      margin-bottom: 2rem;
      padding: 1.5rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
    }

    .section-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #111827;
      margin: 0 0 1rem 0;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #f3f4f6;
    }

    .profile-bio {
      font-size: 1rem;
      color: #374151;
      line-height: 1.6;
      margin: 0;
    }

    .tags-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .conference-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .conference-name {
      font-size: 1rem;
      font-weight: 500;
      color: #111827;
    }

    .connect-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .linkedin-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: #0066cc;
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 0;
      transition: color 0.15s ease;
    }

    .linkedin-link:hover {
      color: #004499;
    }

    .linkedin-icon {
      font-size: 1.25rem;
    }

    .profile-actions {
      position: fixed;
      bottom: 2rem;
      left: 1rem;
      right: 1rem;
      display: flex;
      justify-content: space-around;
      gap: 1rem;
      background: white;
      padding: 1rem;
      border-radius: 1rem;
      box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1);
      z-index: 50;
    }

    .super-like-btn {
      color: #f59e0b !important;
      border-color: #f59e0b !important;
    }

    .edit-profile-section {
      text-align: center;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #e5e7eb;
    }

    @media (max-width: 640px) {
      .profile-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1rem;
      }

      .profile-image {
        width: 100px;
        height: 100px;
      }

      .profile-name {
        font-size: 1.75rem;
      }

      .conference-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }

      .profile-actions {
        bottom: 1rem;
        left: 0.5rem;
        right: 0.5rem;
      }
    }
  `],
  animations: [fadeInOut, scaleInOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, 
    ContainerComponent, 
    TagComponent, 
    ButtonComponent, 
    BadgeComponent
  ]
})
export class ProfileViewComponent {
  private readonly attendeeService = inject(AttendeeService);

  profile = input.required<AttendeeProfile>();
  showActions = input(false);

  readonly currentUser = this.attendeeService.currentUser;

  readonly isCurrentUser = computed(() => 
    this.currentUser()?.id === this.profile().id
  );

  onLike() {
    console.log('Like profile:', this.profile().id);
  }

  onPass() {
    console.log('Pass profile:', this.profile().id);
  }

  onSuperLike() {
    console.log('Super like profile:', this.profile().id);
  }

  onEdit() {
    console.log('Edit profile');
  }
}