import { Component, computed, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchCardComponent } from '@demo/ui-cards';
import { ContainerComponent } from '@demo/ui-layout';
import { BadgeComponent } from '@demo/ui-common';
import { MatchingService } from '@demo/data-access-matching';
import { AttendeeService } from '@demo/data-access-attendee';
import { AttendeeProfile } from '@demo/attendee';
import { Match } from '@demo/matching';
import { fadeInOut, scaleInOut } from '@demo/util-animations';

@Component({
  selector: 'cc-match-list',
  template: `
    <cc-container [padded]="true">
      <div class="matches-header">
        <div class="header-content">
          <h1 class="page-title">Your Matches</h1>
          @if (newMatchCount() > 0) {
            <cc-badge variant="error" class="new-matches-badge">
              {{ newMatchCount() }} new
            </cc-badge>
          }
        </div>
        <p class="subtitle">Connect with your professional matches</p>
      </div>

      @if (loading()) {
        <div class="loading-grid">
          @for (_ of loadingItems; track $index) {
            <div class="match-skeleton">
              <div class="skeleton-avatar"></div>
              <div class="skeleton-content">
                <div class="skeleton-line"></div>
                <div class="skeleton-line short"></div>
                <div class="skeleton-line tiny"></div>
              </div>
            </div>
          }
        </div>
      } @else if (matchProfiles().length === 0) {
        <div class="empty-state" @fadeInOut>
          <div class="empty-icon">💔</div>
          <h2 class="empty-title">No Matches Yet</h2>
          <p class="empty-text">
            Start swiping to find your professional connections!
            Your matches will appear here when mutual interest is found.
          </p>
        </div>
      } @else {
        <div class="matches-grid">
          @for (matchProfile of matchProfiles(); track matchProfile.match.id) {
            <div @scaleInOut>
              <cc-match-card
                [profile]="matchProfile.profile"
                [isNew]="matchProfile.match.isNew"
                [showActions]="true"
                (onCardClick)="viewProfile($event)"
                (onMessage)="startConversation(matchProfile.match)" />
            </div>
          }
        </div>

        @if (matchProfiles().length > 6) {
          <div class="load-more">
            <button class="load-more-btn" (click)="loadMore()">
              Load More Matches
            </button>
          </div>
        }
      }

      <div class="matches-stats" @fadeInOut>
        <div class="stat-item">
          <span class="stat-number">{{ totalMatches() }}</span>
          <span class="stat-label">Total Matches</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ conversationsStarted() }}</span>
          <span class="stat-label">Conversations</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ todaysMatches() }}</span>
          <span class="stat-label">Today</span>
        </div>
      </div>
    </cc-container>
  `,
  styles: [`
    .matches-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 0.5rem;
    }

    .page-title {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      margin: 0;
    }

    .new-matches-badge {
      transform: translateY(-2px);
    }

    .subtitle {
      font-size: 1rem;
      color: #6b7280;
      margin: 0;
    }

    .loading-grid,
    .matches-grid {
      display: grid;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .match-skeleton {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
    }

    .skeleton-avatar {
      width: 60px;
      height: 60px;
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

    .skeleton-line.tiny {
      width: 40%;
      margin-bottom: 0;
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

    .load-more {
      text-align: center;
      margin: 2rem 0;
    }

    .load-more-btn {
      background: #3b82f6;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 0.5rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.15s ease;
    }

    .load-more-btn:hover {
      background: #2563eb;
    }

    .matches-stats {
      display: flex;
      justify-content: space-around;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.5rem;
      margin-top: 2rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: #3b82f6;
      margin-bottom: 0.25rem;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #6b7280;
      font-weight: 500;
    }

    @media (min-width: 640px) {
      .matches-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .matches-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `],
  animations: [fadeInOut, scaleInOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatchCardComponent, ContainerComponent, BadgeComponent]
})
export class MatchListComponent implements OnInit {
  private readonly matchingService = inject(MatchingService);
  private readonly attendeeService = inject(AttendeeService);

  private readonly _loading = signal(true);
  private readonly _matchProfiles = signal<Array<{ match: Match; profile: AttendeeProfile }>>([]);
  private readonly _displayLimit = signal(6);

  readonly loading = this._loading.asReadonly();
  readonly loadingItems = Array(6).fill(null);

  readonly matches = this.matchingService.matches;
  readonly newMatchCount = this.matchingService.newMatchCount;

  readonly matchProfiles = computed(() =>
    this._matchProfiles().slice(0, this._displayLimit())
  );

  readonly totalMatches = computed(() => this.matches().length);

  readonly conversationsStarted = computed(() =>
    this.matches().filter(match => match.conversationStarted).length
  );

  readonly todaysMatches = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.matches().filter(match => match.timestamp >= today).length;
  });

  ngOnInit() {
    this.loadMatchProfiles();
  }

  private async loadMatchProfiles() {
    try {
      const matches = this.matches();
      const profiles: Array<{ match: Match; profile: AttendeeProfile }> = [];

      for (const match of matches) {
        const profile = await this.attendeeService
          .getAttendeeById(match.matchedWithId)
          .toPromise();
        
        if (profile) {
          profiles.push({ match, profile });
        }
      }

      this._matchProfiles.set(profiles);
    } catch (error) {
      console.error('Failed to load match profiles:', error);
    } finally {
      setTimeout(() => {
        this._loading.set(false);
      }, 800);
    }
  }

  loadMore() {
    this._displayLimit.update(limit => limit + 6);
  }

  viewProfile(profile: AttendeeProfile) {
    console.log('View profile:', profile);
    // Navigate to profile view
  }

  startConversation(match: Match) {
    this.matchingService.startConversation(match.id);
    console.log('Start conversation with match:', match);
    // Navigate to chat
  }
}