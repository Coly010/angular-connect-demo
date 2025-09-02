import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { HeaderComponent, NavigationComponent, NavigationItem } from '@demo/ui-layout';
import { AttendeeService } from '@demo/data-access-attendee';
import { MatchingService } from '@demo/data-access-matching';
import { ConferenceService } from '@demo/data-access-conference';

@Component({
  selector: 'cc-shell',
  template: `
    <div class="app-shell">
      <cc-header
        [title]="currentPageTitle()"
        [userName]="currentUser()?.name || null"
        [userPhoto]="currentUser()?.photo || null"
        [notificationCount]="newMatchCount()"
        [showBack]="false"
        [showProfile]="true"
        [showNotifications]="true"
        (onProfile)="navigateToProfile()"
        (onNotifications)="showNotifications()" />

      <main class="app-content">
        <router-outlet />
      </main>

      <cc-navigation
        [items]="navigationItems()"
        (onItemClick)="navigateToPage($event)" />
    </div>
  `,
  styles: [`
    .app-shell {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .app-content {
      flex: 1;
    }

    @media (max-width: 767px) {
      .app-content {
        padding-bottom: 80px; /* Space for bottom navigation on mobile */
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, HeaderComponent, NavigationComponent]
})
export class ShellComponent {
  private readonly router = inject(Router);
  private readonly attendeeService = inject(AttendeeService);
  private readonly matchingService = inject(MatchingService);
  private readonly conferenceService = inject(ConferenceService);

  private readonly _currentPage = signal<string>('swipe');
  readonly currentPage = this._currentPage.asReadonly();

  readonly currentUser = this.attendeeService.currentUser;
  readonly newMatchCount = this.matchingService.newMatchCount;
  readonly currentConference = this.conferenceService.currentConference;

  readonly currentPageTitle = computed(() => {
    const page = this._currentPage();
    const conference = this.currentConference();
    
    switch (page) {
      case 'swipe':
        return conference?.name || 'Discover';
      case 'matches':
        return 'Matches';
      case 'chat':
        return 'Messages';
      case 'profile':
        return 'Profile';
      default:
        return 'ConferenceConnect';
    }
  });

  readonly navigationItems = computed((): NavigationItem[] => {
    const newMatches = this.newMatchCount();
    
    return [
      {
        id: 'swipe',
        label: 'Discover',
        icon: '👥',
        active: this._currentPage() === 'swipe'
      },
      {
        id: 'matches',
        label: 'Matches',
        icon: '💖',
        badge: newMatches > 0 ? newMatches : undefined,
        active: this._currentPage() === 'matches'
      },
      {
        id: 'chat',
        label: 'Messages',
        icon: '💬',
        badge: 2, // Mock unread messages count
        active: this._currentPage() === 'chat'
      },
      {
        id: 'profile',
        label: 'Profile',
        icon: '👤',
        active: this._currentPage() === 'profile'
      }
    ];
  });

  navigateToPage(item: NavigationItem) {
    this._currentPage.set(item.id);
    
    // Navigate using router
    if (item.id === 'swipe') {
      this.router.navigate(['/']);
    } else {
      this.router.navigate([item.id]);
    }
    
    // Clear new match notifications when viewing matches
    if (item.id === 'matches') {
      this.matchingService.clearNewMatches();
    }
  }

  navigateToProfile() {
    this._currentPage.set('profile');
    this.router.navigate(['/profile']);
  }

  showNotifications() {
    console.log('Show notifications');
  }
}