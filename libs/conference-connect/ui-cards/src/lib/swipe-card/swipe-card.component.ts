import { Component, input, output, ChangeDetectionStrategy, ElementRef, inject, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendeeProfile } from '@demo/attendee';
import { TagComponent, ButtonComponent } from '@demo/ui-common';

@Component({
  selector: 'cc-swipe-card',
  template: `
    <div class="swipe-card" 
         [class.swiping-right]="swipeDirection() === 'right'"
         [class.swiping-left]="swipeDirection() === 'left'">
      
      <div class="swipe-overlay swipe-overlay-like">
        <div class="swipe-text">LIKE</div>
      </div>
      
      <div class="swipe-overlay swipe-overlay-pass">
        <div class="swipe-text">PASS</div>
      </div>

      <div class="card-image">
        <img [src]="profile().photo" [alt]="profile().name" />
        @if (profile().distance) {
          <div class="distance-badge">{{ profile().distance }} km away</div>
        }
      </div>

      <div class="card-content">
        <div class="profile-header">
          <h2 class="profile-name">{{ profile().name }}, {{ calculateAge() }}</h2>
          <p class="profile-title">{{ profile().title }}</p>
          <p class="profile-company">{{ profile().company }}</p>
        </div>

        <p class="profile-bio">{{ profile().bio }}</p>

        @if (profile().skills.length > 0) {
          <div class="profile-section">
            <h4 class="section-title">Skills</h4>
            <div class="tags">
              @for (skill of profile().skills.slice(0, 4); track skill) {
                <cc-tag variant="skill">{{ skill }}</cc-tag>
              }
            </div>
          </div>
        }

        @if (profile().networkingGoals.length > 0) {
          <div class="profile-section">
            <h4 class="section-title">Looking For</h4>
            <div class="tags">
              @for (goal of profile().networkingGoals; track goal) {
                <cc-tag variant="goal">{{ goal }}</cc-tag>
              }
            </div>
          </div>
        }
      </div>

      <div class="swipe-actions">
        <cc-button 
          variant="outline" 
          size="large"
          class="action-btn"
          (onClick)="onPass.emit()">
          <span class="action-icon">✗</span>
        </cc-button>
        
        <cc-button 
          variant="outline" 
          size="large"
          class="action-btn super-like"
          (onClick)="onSuperLike.emit()">
          <span class="action-icon">⭐</span>
        </cc-button>
        
        <cc-button 
          variant="primary" 
          size="large"
          class="action-btn"
          (onClick)="onLike.emit()">
          <span class="action-icon">♥</span>
        </cc-button>
      </div>
    </div>
  `,
  styles: [`
    .swipe-card {
      position: relative;
      width: 100%;
      max-width: 400px;
      height: 600px;
      background: white;
      border-radius: 1.25rem;
      box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.25),
                  0 8px 16px -8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      cursor: grab;
      display: flex;
      flex-direction: column;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .swipe-card.swiping-right {
      transform: translateX(20px) rotate(5deg);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3),
                  0 12px 20px -8px rgba(0, 0, 0, 0.15);
    }

    .swipe-card.swiping-left {
      transform: translateX(-20px) rotate(-5deg);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3),
                  0 12px 20px -8px rgba(0, 0, 0, 0.15);
    }

    .swipe-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: 10;
      pointer-events: none;
    }

    .swipe-overlay-like {
      background: rgba(34, 197, 94, 0.9);
    }

    .swipe-overlay-pass {
      background: rgba(239, 68, 68, 0.9);
    }

    .swiping-right .swipe-overlay-like,
    .swiping-left .swipe-overlay-pass {
      opacity: 1;
    }

    .swipe-text {
      color: white;
      font-size: 2rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .card-image {
      position: relative;
      width: 100%;
      height: 300px;
      overflow: hidden;
      flex-shrink: 0;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    .distance-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(0, 0, 0, 0.75);
      color: white;
      padding: 0.5rem 0.875rem;
      border-radius: 1rem;
      font-size: 0.825rem;
      font-weight: 600;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .card-content {
      padding: 1.5rem;
      flex: 1;
      overflow-y: auto;
      min-height: 0;
    }

    .profile-header {
      margin-bottom: 1rem;
    }

    .profile-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.5rem 0;
    }

    .profile-title {
      font-size: 1rem;
      font-weight: 500;
      color: #3b82f6;
      margin: 0 0 0.25rem 0;
    }

    .profile-company {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0;
    }

    .profile-bio {
      font-size: 0.875rem;
      color: #374151;
      line-height: 1.6;
      margin: 0 0 1.5rem 0;
    }

    .profile-section {
      margin-bottom: 1.5rem;
    }

    .section-title {
      font-size: 0.875rem;
      font-weight: 600;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 0 0 0.75rem 0;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .swipe-actions {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 1rem;
      background: white;
      border-top: 1px solid #e5e7eb;
      flex-shrink: 0;
      position: relative;
      z-index: 2;
      min-height: 96px;
    }

    .action-btn {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      box-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.15);
    }

    .action-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.2);
    }

    .action-btn:active {
      transform: scale(0.95);
    }

    .action-icon {
      font-size: 1.5rem;
    }

    .super-like .action-icon {
      font-size: 1.25rem;
    }

    @media (min-width: 768px) {
      .swipe-card {
        max-width: 400px;
        height: 650px;
      }
      
      .card-image {
        height: 320px;
      }
      
      .swipe-actions {
        padding: 1.5rem;
      }
      
      .action-btn {
        width: 72px;
        height: 72px;
        box-shadow: 0 6px 20px -6px rgba(0, 0, 0, 0.2);
      }
      
      .action-btn:hover {
        transform: scale(1.08);
        box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.25);
      }
      
      .action-icon {
        font-size: 1.625rem;
      }
      
      .super-like .action-icon {
        font-size: 1.375rem;
      }
    }

    @media (max-width: 640px) {
      .swipe-card {
        max-width: 100%;
        height: min(580px, calc(100vh - 160px));
        margin: 0 0.5rem;
      }
      
      .card-image {
        height: min(280px, 45vh);
      }
      
      .card-content {
        padding: 1.25rem;
      }
      
      .action-btn {
        width: 56px;
        height: 56px;
      }
      
      .action-icon {
        font-size: 1.375rem;
      }
    }

    @media (max-width: 430px) {
      .swipe-card {
        height: min(540px, calc(100vh - 140px));
        margin: 0 0.25rem;
        border-radius: 1rem;
      }
      
      .card-image {
        height: min(260px, 42vh);
      }
      
      .card-content {
        padding: 1rem;
      }
      
      .swipe-actions {
        padding: 0.875rem;
      }
      
      .action-btn {
        width: 52px;
        height: 52px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TagComponent, ButtonComponent]
})
export class SwipeCardComponent implements AfterViewInit {
  private elementRef = inject(ElementRef);
  
  profile = input.required<AttendeeProfile>();
  swipeDirection = input<'left' | 'right' | null>(null);
  
  onLike = output<void>();
  onPass = output<void>();
  onSuperLike = output<void>();

  ngAfterViewInit() {
    // Initialize Hammer.js gestures here if needed
  }

  calculateAge(): number {
    // Mock age calculation - in real app this would come from profile data
    return Math.floor(Math.random() * 15) + 25;
  }
}