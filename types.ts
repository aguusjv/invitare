export type EventType = 'wedding' | 'birthday15' | 'birthday' | 'corporate';

export interface RSVP {
  id: string;
  guestName: string;
  status: 'confirmed' | 'pending' | 'declined';
  guestsCount: number;
  dietaryRestrictions?: string;
  message?: string;
  timestamp: number;
}

export interface LocationDetail {
  title: string;
  name: string;
  address: string;
  url: string;
  time: string;
}

export interface EventData {
  id: string;
  type: EventType;
  title: string;
  date: string; // ISO string for countdown
  displayDate: string;
  message: string;
  heroImage: string;
  ceremony?: LocationDetail;
  party?: LocationDetail;
  dressCode: string;
  hashtag?: string;
  bankInfo?: {
    alias: string;
    cbu: string;
    bank: string;
  };
  galleryImages: string[];
}
