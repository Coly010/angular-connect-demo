import { Component, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileViewComponent } from '../profile-view/profile-view.component';
import { AttendeeService } from '@demo/data-access-attendee';
import { AttendeeProfile } from '@demo/attendee';

@Component({
  selector: 'cc-profile',
  template: `
    <div class="profile-feature">
      @if (currentUserProfile()) {
        <cc-profile-view 
          [profile]="currentUserProfile()!" 
          [showActions]="false" />
      } @else {
        <div class="loading-state">
          <div class="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .profile-feature {
      width: 100%;
      min-height: 100vh;
      background: #f8fafc;
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      gap: 1rem;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #e5e7eb;
      border-top: 3px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading-state p {
      color: #6b7280;
      font-size: 1rem;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ProfileViewComponent]
})
export class ProfileComponent implements OnInit {
  private readonly attendeeService = inject(AttendeeService);

  private readonly _currentUserProfile = signal<AttendeeProfile | null>(null);
  readonly currentUserProfile = this._currentUserProfile.asReadonly();

  ngOnInit() {
    const currentUser = this.attendeeService.currentUser();
    if (currentUser) {
      this.attendeeService.getAttendeeById(currentUser.id).subscribe(profile => {
        if (profile) {
          this._currentUserProfile.set(profile);
        }
      });
    }
  }
}