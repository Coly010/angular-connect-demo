import { Injectable, signal } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Conference, ConferenceContext } from '@demo/conference';
import { MOCK_CONFERENCES } from '@demo/util-mock-data';

@Injectable({
  providedIn: 'root'
})
export class ConferenceService {
  private readonly _currentConference = signal<Conference | null>(MOCK_CONFERENCES[0]);
  private readonly _availableConferences = signal<Conference[]>(MOCK_CONFERENCES);

  readonly currentConference = this._currentConference.asReadonly();
  readonly availableConferences = this._availableConferences.asReadonly();

  getConferences(): Observable<Conference[]> {
    return of(MOCK_CONFERENCES).pipe(delay(300));
  }

  getConferenceById(id: string): Observable<Conference | null> {
    const conference = MOCK_CONFERENCES.find(c => c.id === id);
    return of(conference || null).pipe(delay(200));
  }

  setCurrentConference(conference: Conference): void {
    this._currentConference.set(conference);
  }

  getConferenceContext(): Observable<ConferenceContext> {
    const context: ConferenceContext = {
      currentConference: this._currentConference(),
      availableConferences: this._availableConferences()
    };
    
    return of(context).pipe(delay(100));
  }

  searchConferences(query: string): Observable<Conference[]> {
    const filtered = MOCK_CONFERENCES.filter(conference =>
      conference.name.toLowerCase().includes(query.toLowerCase()) ||
      conference.description.toLowerCase().includes(query.toLowerCase()) ||
      conference.location.toLowerCase().includes(query.toLowerCase())
    );
    
    return of(filtered).pipe(delay(400));
  }

  getConferencesByCategory(category: string): Observable<Conference[]> {
    const filtered = MOCK_CONFERENCES.filter(conference =>
      conference.category.toLowerCase() === category.toLowerCase()
    );
    
    return of(filtered).pipe(delay(300));
  }
}