import { useEffect, useState } from 'react';
import { BookingDraft, IvuRecord, PatientSessionState } from '../types/femsense';

const STORAGE_KEY = 'femsense_pacientes_session_v1';

export const createEmptyBookingDraft = (): BookingDraft => ({
  fullName: '',
  nationalId: '',
  phoneInput: '',
  modality: 'En Consultorio',
  sector: 'Carapungo',
  customSector: '',
  serviceReason: 'Ginecología',
  preferredDate: '',
  schedulePreference: 'Mañana (08:00 - 12:00)',
  attachIvuSummary: false,
  attachManchesterSummary: false,
  notes: '',
  sessionPrepared: false,
  sessionHistory: [],
  updatedAt: Date.now(),
});

export const createEmptyIvuRecord = (): IvuRecord => ({
  selectedSymptomIds: [],
  feverStatus: 'NONE',
  isPregnant: false,
  durationLabel: '< 24 horas',
  medicationsAndAllergies: '',
});

export const createInitialSession = (): PatientSessionState => ({
  bookingDraft: createEmptyBookingDraft(),
  ivuRecord: createEmptyIvuRecord(),
  manchesterSelectedIds: [],
  manchesterLevel: null,
});

export function usePatientSession(persistInSessionStorage = true) {
  const [state, setState] = useState<PatientSessionState>(() => {
    if (!persistInSessionStorage || typeof window === 'undefined') {
      return createInitialSession();
    }
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialSession();
      const parsed = JSON.parse(raw) as PatientSessionState;
      return {
        ...createInitialSession(),
        ...parsed,
        bookingDraft: { ...createEmptyBookingDraft(), ...parsed.bookingDraft },
        ivuRecord: { ...createEmptyIvuRecord(), ...parsed.ivuRecord },
      };
    } catch {
      return createInitialSession();
    }
  });

  useEffect(() => {
    if (!persistInSessionStorage || typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, persistInSessionStorage]);

  const updateBookingDraft = (updater: (prev: BookingDraft) => BookingDraft) => {
    setState((prev) => ({
      ...prev,
      bookingDraft: { ...updater(prev.bookingDraft), updatedAt: Date.now() },
    }));
  };

  const resetDraft = () => {
    setState((prev) => ({
      ...prev,
      bookingDraft: createEmptyBookingDraft(),
    }));
  };

  const clearAllSessionData = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
    setState(createInitialSession());
  };

  return {
    state,
    setState,
    updateBookingDraft,
    resetDraft,
    clearAllSessionData,
  };
}
