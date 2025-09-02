import { NetworkingGoal } from './attendee.types';

export interface Attendee {
  id: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  bio: string;
  skills: string[];
  networkingGoals: NetworkingGoal[];
  linkedIn: string;
  conference: string;
}

export interface AttendeeProfile extends Attendee {
  distance?: number;
  mutualConnections?: number;
}

export interface SwipeEvent {
  attendeeId: string;
  action: 'like' | 'pass' | 'superLike';
  timestamp: Date;
}