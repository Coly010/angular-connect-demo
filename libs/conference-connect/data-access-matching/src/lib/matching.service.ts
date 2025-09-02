import { Injectable, computed, signal, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Match, MatchingPreferences } from '@demo/matching';
import { AttendeeService } from '@demo/data-access-attendee';

@Injectable({
  providedIn: 'root'
})
export class MatchingService {
  private readonly attendeeService = inject(AttendeeService);
  
  private readonly _matches = signal<Match[]>([]);
  private readonly _newMatchCount = signal(0);

  readonly matches = this._matches.asReadonly();
  readonly newMatchCount = this._newMatchCount.asReadonly();

  readonly matchedAttendeeIds = computed(() => 
    this._matches().map(match => match.matchedWithId)
  );

  checkForMatches(attendeeId: string, action: 'like' | 'superLike'): Observable<Match | null> {
    const likedAttendees = this.attendeeService.likedAttendees();
    const shouldMatch = Math.random() < 0.3;
    
    if (shouldMatch) {
      const newMatch: Match = {
        id: `match-${Date.now()}`,
        attendeeId: this.attendeeService.currentUser()?.id || 'current-user',
        matchedWithId: attendeeId,
        type: action === 'superLike' ? 'super' : 'regular',
        timestamp: new Date(),
        isNew: true,
        conversationStarted: false
      };

      this._matches.update(matches => [...matches, newMatch]);
      this._newMatchCount.update(count => count + 1);

      return of(newMatch).pipe(delay(1000));
    }

    return of(null).pipe(delay(500));
  }

  getMatches(): Observable<Match[]> {
    return of(this._matches()).pipe(delay(200));
  }

  markMatchAsViewed(matchId: string): void {
    this._matches.update(matches => 
      matches.map(match => 
        match.id === matchId 
          ? { ...match, isNew: false }
          : match
      )
    );
    
    this._newMatchCount.update(count => Math.max(0, count - 1));
  }

  startConversation(matchId: string): void {
    this._matches.update(matches => 
      matches.map(match => 
        match.id === matchId 
          ? { ...match, conversationStarted: true, isNew: false }
          : match
      )
    );
  }

  getMatchingScore(attendeeId1: string, attendeeId2: string): number {
    return Math.random() * 0.4 + 0.6;
  }

  getMatchingReasons(attendeeId1: string, attendeeId2: string): string[] {
    const reasons = [
      'Both interested in React development',
      'Similar networking goals',
      'Work in related industries',
      'Complementary skill sets',
      'Both attending same workshops'
    ];

    return reasons.slice(0, Math.floor(Math.random() * 3) + 1);
  }

  clearNewMatches(): void {
    this._newMatchCount.set(0);
    this._matches.update(matches => 
      matches.map(match => ({ ...match, isNew: false }))
    );
  }
}