import { ConferenceCategory } from './conference.types';

export interface Conference {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  category: ConferenceCategory;
  attendeeCount: number;
  website?: string;
  logo?: string;
}

export interface ConferenceContext {
  currentConference: Conference | null;
  availableConferences: Conference[];
}