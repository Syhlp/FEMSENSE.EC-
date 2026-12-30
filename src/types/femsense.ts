export type AttentionModality = 'En Consultorio' | 'Visita a Domicilio';

export type ManchesterLevel = 'ROJO' | 'NARANJA' | 'AMARILLO' | 'VERDE' | 'AZUL' | null;

export interface BookingDraft {
  fullName: string;
  nationalId: string;
  phoneInput: string;
  modality: AttentionModality;
  sector: string;
  customSector: string;
  serviceReason: string;
  preferredDate: string;
  schedulePreference: string;
  attachIvuSummary: boolean;
  attachManchesterSummary: boolean;
  notes: string;
  sessionPrepared: boolean;
  sessionHistory: string[];
  updatedAt: number;
}

export interface IvuRecord {
  selectedSymptomIds: string[];
  feverStatus: 'NONE' | 'LOW' | 'HIGH';
  isPregnant: boolean;
  durationLabel: string;
  medicationsAndAllergies: string;
}

export interface PatientSessionState {
  bookingDraft: BookingDraft;
  ivuRecord: IvuRecord;
  manchesterSelectedIds: string[];
  manchesterLevel: ManchesterLevel;
}
