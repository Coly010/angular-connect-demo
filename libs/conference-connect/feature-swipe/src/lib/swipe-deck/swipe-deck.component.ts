import { Component, computed, inject, signal, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SwipeCardComponent } from '@demo/ui-cards';
import { ContainerComponent } from '@demo/ui-layout';
import { AttendeeService } from '@demo/data-access-attendee';
import { MatchingService } from '@demo/data-access-matching';
import { ConferenceService } from '@demo/data-access-conference';
import { AttendeeProfile, SwipeEvent } from '@demo/attendee';
import { swipeAnimations, fadeInOut, scaleInOut } from '@demo/util-animations';

@Component({
  selector: 'cc-swipe-deck',
  template: `
    <cc-container maxWidth="sm" [padded]="true">
      <div class="swipe-deck">
        @if (loading()) {
          <div class="loading-state" @fadeInOut>
            <div class="loading-card">
              <div class="loading-shimmer"></div>
              <div class="loading-content">
                <div class="loading-line"></div>
                <div class="loading-line short"></div>
                <div class="loading-line"></div>
              </div>
            </div>
          </div>
        } @else if (currentAttendees().length === 0) {
          <div class="empty-state" @fadeInOut>
            <div class="empty-icon">🎉</div>
            <h2 class="empty-title">No More Profiles!</h2>
            <p class="empty-text">
              You've viewed all available attendees for this conference.
              Check back later for new connections!
            </p>
          </div>
        } @else {
          <div class="card-stack">
            @for (attendee of visibleCards(); track attendee.id; let i = $index) {
              <div 
                class="card-wrapper"
                [style.z-index]="visibleCards().length - i"
                [style.transform]="getCardTransform(i)"
                [@cardStack]="getCardState(i)">
                
                <cc-swipe-card 
                  [profile]="attendee"
                  [swipeDirection]="i === 0 ? swipeDirection() : null"
                  (onLike)="handleSwipe(attendee, 'like')"
                  (onPass)="handleSwipe(attendee, 'pass')"
                  (onSuperLike)="handleSwipe(attendee, 'superLike')" />
              </div>
            }
          </div>

          @if (showMatchFound()) {
            <div class="match-overlay" @fadeInOut>
              <div class="match-content" @scaleInOut>
                <div class="match-icon">💖</div>
                <h2 class="match-title">It's a Match!</h2>
                <p class="match-text">You and {{ matchedProfile()?.name }} liked each other</p>
              </div>
            </div>
          }
        }

        <div class="deck-info">
          <p class="remaining-count">
            {{ currentAttendees().length }} profiles remaining
          </p>
          <p class="conference-name">
            {{ currentConference()?.name || 'Conference' }}
          </p>
        </div>
      </div>
    </cc-container>
  `,
  styles: [`
    .swipe-deck {
      position: relative;
      height: 100%;
      max-height: calc(100vh - 140px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: visible;
    }

    @media (min-width: 768px) {
      .swipe-deck {
        max-height: calc(100vh - 80px);
        overflow: visible;
      }
    }

    .loading-state,
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
    }

    .loading-card {
      width: 320px;
      height: 500px;
      background: white;
      border-radius: 1rem;
      box-shadow: 0 8px 25px -8px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }

    .loading-shimmer {
      width: 100%;
      height: 200px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .loading-content {
      padding: 1.5rem;
    }

    .loading-line {
      height: 16px;
      background: #e5e7eb;
      border-radius: 8px;
      margin-bottom: 1rem;
    }

    .loading-line.short {
      width: 60%;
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
      max-width: 300px;
      line-height: 1.5;
    }

    .card-stack {
      position: relative;
      width: 320px;
      height: 500px;
    }

    @media (min-width: 768px) {
      .card-stack {
        width: 400px;
        height: 650px;
      }
    }

    .card-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      transition: transform 0.3s ease;
    }

    .match-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .match-content {
      background: white;
      padding: 3rem 2rem;
      border-radius: 1rem;
      text-align: center;
      max-width: 320px;
      margin: 1rem;
    }

    .match-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .match-title {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 1rem 0;
    }

    .match-text {
      font-size: 1rem;
      color: #6b7280;
      margin: 0;
    }

    .deck-info {
      position: absolute;
      bottom: 1rem;
      text-align: center;
    }

    .remaining-count {
      font-size: 0.875rem;
      color: #6b7280;
      margin: 0 0 0.25rem 0;
    }

    .conference-name {
      font-size: 0.75rem;
      color: #9ca3af;
      margin: 0;
    }

    @media (max-width: 640px) {
      .swipe-deck {
        max-height: calc(100vh - 120px);
        padding: 0.5rem 0;
      }
      
      .card-stack {
        width: calc(100vw - 2rem);
        max-width: 340px;
        height: min(500px, calc(100vh - 200px));
      }
      
      .deck-info {
        position: relative;
        bottom: auto;
        margin-top: 1rem;
      }
    }

    @media (max-width: 430px) {
      .swipe-deck {
        max-height: calc(100vh - 100px);
      }
      
      .card-stack {
        width: calc(100vw - 1.5rem);
        max-width: 320px;
        height: min(480px, calc(100vh - 180px));
      }
    }
  `],
  animations: [swipeAnimations, fadeInOut, scaleInOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SwipeCardComponent, ContainerComponent]
})
export class SwipeDeckComponent implements OnInit {
  private readonly attendeeService = inject(AttendeeService);
  private readonly matchingService = inject(MatchingService);
  private readonly conferenceService = inject(ConferenceService);

  private readonly _loading = signal(true);
  private readonly _swipeDirection = signal<'left' | 'right' | null>(null);
  private readonly _showMatchFound = signal(false);
  private readonly _matchedProfile = signal<AttendeeProfile | null>(null);

  readonly loading = this._loading.asReadonly();
  readonly swipeDirection = this._swipeDirection.asReadonly();
  readonly showMatchFound = this._showMatchFound.asReadonly();
  readonly matchedProfile = this._matchedProfile.asReadonly();

  readonly currentAttendees = this.attendeeService.availableAttendees;
  readonly currentConference = this.conferenceService.currentConference;

  readonly visibleCards = computed(() => 
    this.currentAttendees().slice(0, 3)
  );

  ngOnInit() {
    setTimeout(() => {
      this._loading.set(false);
    }, 1000);
  }

  handleSwipe(attendee: AttendeeProfile, action: 'like' | 'pass' | 'superLike') {
    this._swipeDirection.set(action === 'pass' ? 'left' : 'right');

    const swipeEvent: SwipeEvent = {
      attendeeId: attendee.id,
      action,
      timestamp: new Date()
    };

    this.attendeeService.swipeAttendee(swipeEvent);

    if (action === 'like' || action === 'superLike') {
      this.matchingService.checkForMatches(attendee.id, action).subscribe(match => {
        if (match) {
          this._matchedProfile.set(attendee);
          this._showMatchFound.set(true);
          setTimeout(() => {
            this._showMatchFound.set(false);
            this._matchedProfile.set(null);
          }, 3000);
        }
      });
    }

    setTimeout(() => {
      this._swipeDirection.set(null);
    }, 300);
  }

  getCardTransform(index: number): string {
    const scale = 1 - (index * 0.05);
    const translateY = index * 8;
    return `scale(${scale}) translateY(${translateY}px)`;
  }

  getCardState(index: number): string {
    if (index === 0) return 'front';
    if (index === 1) return 'middle';
    return 'back';
  }
}