import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendeeProfile } from '@demo/attendee';
import { TagComponent } from '@demo/ui-common';

@Component({
  selector: 'cc-profile-card',
  template: `
    <div class="profile-card" (click)="onCardClick.emit(profile())">
      <div class="profile-image">
        <img [src]="profile().photo" [alt]="profile().name" loading="lazy" />
        @if (profile().distance) {
          <div class="distance-badge">{{ profile().distance }} km away</div>
        }
      </div>
      
      <div class="profile-content">
        <div class="profile-header">
          <h3 class="profile-name">{{ profile().name }}</h3>
          <p class="profile-title">{{ profile().title }}</p>
          <p class="profile-company">{{ profile().company }}</p>
        </div>

        @if (showBio()) {
          <p class="profile-bio">{{ profile().bio }}</p>
        }

        @if (showSkills() && profile().skills.length > 0) {
          <div class="profile-section">
            <h4 class="section-title">Skills</h4>
            <div class="tags">
              @for (skill of profile().skills.slice(0, 3); track skill) {
                <cc-tag variant="skill">{{ skill }}</cc-tag>
              }
              @if (profile().skills.length > 3) {
                <cc-tag>+{{ profile().skills.length - 3 }} more</cc-tag>
              }
            </div>
          </div>
        }

        @if (showGoals() && profile().networkingGoals.length > 0) {
          <div class="profile-section">
            <h4 class="section-title">Networking Goals</h4>
            <div class="tags">
              @for (goal of profile().networkingGoals.slice(0, 2); track goal) {
                <cc-tag variant="goal">{{ goal }}</cc-tag>
              }
              @if (profile().networkingGoals.length > 2) {
                <cc-tag>+{{ profile().networkingGoals.length - 2 }} more</cc-tag>
              }
            </div>
          </div>
        }

        @if (profile().mutualConnections && profile().mutualConnections! > 0) {
          <div class="mutual-connections">
            <span class="mutual-text">{{ profile().mutualConnections }} mutual connections</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .profile-card {
      background: white;
      border-radius: 1rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .profile-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1);
    }

    .profile-image {
      position: relative;
      width: 100%;
      height: 200px;
      overflow: hidden;
    }

    .profile-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .distance-badge {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      background: rgba(0, 0, 0, 0.7);
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .profile-content {
      padding: 1.25rem;
    }

    .profile-header {
      margin-bottom: 1rem;
    }

    .profile-name {
      font-size: 1.25rem;
      font-weight: 600;
      color: #111827;
      margin: 0 0 0.25rem 0;
    }

    .profile-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: #3b82f6;
      margin: 0 0 0.125rem 0;
    }

    .profile-company {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0;
    }

    .profile-bio {
      font-size: 0.875rem;
      color: #374151;
      line-height: 1.5;
      margin: 0 0 1rem 0;
    }

    .profile-section {
      margin-bottom: 1rem;
    }

    .section-title {
      font-size: 0.75rem;
      font-weight: 600;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 0 0 0.5rem 0;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .mutual-connections {
      padding-top: 1rem;
      border-top: 1px solid #e5e7eb;
    }

    .mutual-text {
      font-size: 0.75rem;
      color: #6b7280;
      font-weight: 500;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TagComponent]
})
export class ProfileCardComponent {
  profile = input.required<AttendeeProfile>();
  showBio = input(true);
  showSkills = input(true);
  showGoals = input(true);
  
  onCardClick = output<AttendeeProfile>();
}