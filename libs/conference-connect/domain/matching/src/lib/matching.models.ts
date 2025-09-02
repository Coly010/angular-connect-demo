import { MatchType } from './matching.types';

export interface Match {
  id: string;
  attendeeId: string;
  matchedWithId: string;
  type: MatchType;
  timestamp: Date;
  isNew: boolean;
  conversationStarted: boolean;
}

export interface MatchingPreferences {
  maxDistance?: number;
  preferredSkills: string[];
  preferredGoals: string[];
  excludeCompanies: string[];
}