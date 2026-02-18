import React, { createContext, useContext, useState, useEffect } from 'react';
import { EventData, RSVP } from './types';
import { INITIAL_EVENTS, INITIAL_RSVPS } from './constants';

interface AppContextType {
  events: EventData[];
  rsvps: Record<string, RSVP[]>;
  addRSVP: (eventId: string, rsvp: Omit<RSVP, 'id' | 'timestamp'>) => void;
  updateEvent: (updatedEvent: EventData) => void;
  resetToDefaults: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function mergeEvents(saved: EventData[] | null, defaults: EventData[]): EventData[] {
  if (!saved || !Array.isArray(saved) || saved.length === 0) return defaults;

  const map = new Map<string, EventData>();
  saved.forEach((e) => {
    if (e && typeof e.id === 'string') map.set(e.id, e);
  });

  defaults.forEach((d) => {
    if (!map.has(d.id)) map.set(d.id, d);
  });

  return Array.from(map.values());
}

function mergeRsvps(
  saved: Record<string, RSVP[]> | null,
  defaults: Record<string, RSVP[]>,
  eventIds: string[]
) {
  const base: Record<string, RSVP[]> = saved && typeof saved === 'object' ? saved : defaults;
  const merged: Record<string, RSVP[]> = { ...base };

  eventIds.forEach((id) => {
    if (!merged[id]) merged[id] = [];
  });

  return merged;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<EventData[]>(() => {
    const saved = safeParse<EventData[]>(localStorage.getItem('invitare_events'));
    return mergeEvents(saved, INITIAL_EVENTS);
  });

  const [rsvps, setRsvps] = useState<Record<string, RSVP[]>>(() => {
    const saved = safeParse<Record<string, RSVP[]>>(localStorage.getItem('invitare_rsvps'));
    const ids = (safeParse<EventData[]>(localStorage.getItem('invitare_events')) ?? INITIAL_EVENTS).map((e) => e.id);
    return mergeRsvps(saved, INITIAL_RSVPS, ids);
  });

  useEffect(() => {
    localStorage.setItem('invitare_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('invitare_rsvps', JSON.stringify(rsvps));
  }, [rsvps]);

  useEffect(() => {
    const ids = events.map((e) => e.id);
    setRsvps((prev) => mergeRsvps(prev, INITIAL_RSVPS, ids));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events.length]);

  const addRSVP = (eventId: string, rsvpData: Omit<RSVP, 'id' | 'timestamp'>) => {
    const newRSVP: RSVP = {
      ...rsvpData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };

    setRsvps((prev) => ({
      ...prev,
      [eventId]: [...(prev[eventId] || []), newRSVP],
    }));
  };

  const updateEvent = (updatedEvent: EventData) => {
    setEvents((prev) => prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e)));
  };

  const resetToDefaults = () => {
    localStorage.removeItem('invitare_events');
    localStorage.removeItem('invitare_rsvps');
    setEvents(INITIAL_EVENTS);
    setRsvps(INITIAL_RSVPS);
  };

  return (
    <AppContext.Provider value={{ events, rsvps, addRSVP, updateEvent, resetToDefaults }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
