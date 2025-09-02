import { Injectable, computed, signal } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Attendee, AttendeeProfile, SwipeEvent } from '@demo/attendee';
import { MOCK_ATTENDEES } from '@demo/util-mock-data';

@Injectable({
  providedIn: 'root'
})
export class AttendeeService {
  private readonly _currentUser = signal<Attendee | null>(MOCK_ATTENDEES[0]);
  private readonly _viewedAttendees = signal<Set<string>>(new Set());
  private readonly _likedAttendees = signal<Set<string>>(new Set());
  private readonly _passedAttendees = signal<Set<string>>(new Set());

  readonly currentUser = this._currentUser.asReadonly();
  readonly viewedAttendees = this._viewedAttendees.asReadonly();
  readonly likedAttendees = this._likedAttendees.asReadonly();
  readonly passedAttendees = this._passedAttendees.asReadonly();

  readonly availableAttendees = computed(() => {
    const viewed = this._viewedAttendees();
    const currentUserId = this._currentUser()?.id;
    
    return MOCK_ATTENDEES.filter(attendee => 
      attendee.id !== currentUserId && 
      !viewed.has(attendee.id)
    );
  });

  getAttendeesForConference(conferenceId: string): Observable<AttendeeProfile[]> {
    const attendees = MOCK_ATTENDEES
      .filter(attendee => 
        attendee.conference === conferenceId || 
        conferenceId === 'Acme Conf 2025'
      )
      .map(attendee => ({
        ...attendee,
        distance: Math.floor(Math.random() * 5) + 1,
        mutualConnections: Math.floor(Math.random() * 10)
      }));

    return of(attendees).pipe(delay(500));
  }

  getAttendeeById(id: string): Observable<AttendeeProfile | null> {
    const attendee = MOCK_ATTENDEES.find(a => a.id === id);
    if (!attendee) {
      return of(null);
    }

    const profile: AttendeeProfile = {
      ...attendee,
      distance: Math.floor(Math.random() * 5) + 1,
      mutualConnections: Math.floor(Math.random() * 10)
    };

    return of(profile).pipe(delay(200));
  }

  swipeAttendee(event: SwipeEvent): void {
    this._viewedAttendees.update(viewed => new Set([...viewed, event.attendeeId]));
    
    switch (event.action) {
      case 'like':
      case 'superLike':
        this._likedAttendees.update(liked => new Set([...liked, event.attendeeId]));
        break;
      case 'pass':
        this._passedAttendees.update(passed => new Set([...passed, event.attendeeId]));
        break;
    }
  }

  resetSwipes(): void {
    this._viewedAttendees.set(new Set());
    this._likedAttendees.set(new Set());
    this._passedAttendees.set(new Set());
  }

  setCurrentUser(user: Attendee): void {
    this._currentUser.set(user);
  }
}