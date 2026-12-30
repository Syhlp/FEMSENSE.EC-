import { BookingDraft, IvuRecord, ManchesterLevel } from '../types/femsense';

export const FEMSENSE_BRAND = {
  whatsappDigits: '593999029427',
  whatsappDisplay: '+593 99 902 9427',
  instagramHandle: '@femsense.ec',
  instagramUrl: 'https://www.instagram.com/femsense.ec/',
  tiktokHandle: 'femsense.ec',
  tiktokUrl: 'https://www.tiktok.com/@femsense.ec',
  clinicLocation: 'Carapungo, Quito, Ecuador • Consultorio y Domicilio',
};

export function buildBookingMessage(
  draft: BookingDraft,
  ivu: IvuRecord,
  manchesterLevel: ManchesterLevel
): string {
  const sectorText =
    draft.modality === 'Visita a Domicilio'
      ? draft.sector === 'Otro sector'
        ? draft.customSector.trim() || 'Otro sector (Quito)'
        : draft.sector
      : 'Consultorio FEMSENSE.EC (Carapungo)';

  const lines = [
    'Hola FEMSENSE.EC, deseo solicitar una cita:',
    `• Paciente: ${draft.fullName.trim()}`,
    `• Cédula: ${draft.nationalId.replace(/\D/g, '')}`,
    `• Celular: ${draft.phoneInput.trim()}`,
    `• Modalidad: ${draft.modality} (${sectorText})`,
    `• Servicio: ${draft.serviceReason}`,
    `• Fecha preferida: ${draft.preferredDate || 'Por coordinar'} (${draft.schedulePreference})`,
  ];

  if (draft.attachIvuSummary && ivu.selectedSymptomIds.length > 0) {
    lines.push(`• Resumen IVU: ${ivu.selectedSymptomIds.length} síntoma(s), fiebre=${ivu.feverStatus}`);
  }
  if (draft.attachManchesterSummary && manchesterLevel) {
    lines.push(`• Triaje Manchester: ${manchesterLevel}`);
  }
  if (draft.notes.trim()) {
    lines.push(`• Observaciones: ${draft.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${FEMSENSE_BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
