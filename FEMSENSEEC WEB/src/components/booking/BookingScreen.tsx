import React, { useRef, useState } from 'react';
import { AttentionModality, BookingDraft, IvuRecord, ManchesterLevel } from '../../types/femsense';
import { isValidEcuadorCedula, normalizeEcuadorPhone } from '../../utils/validators';
import { buildBookingMessage, buildWhatsAppUrl, FEMSENSE_BRAND } from '../../utils/whatsapp';

interface Props {
  draft: BookingDraft;
  ivuRecord: IvuRecord;
  manchesterLevel: ManchesterLevel;
  onChangeDraft: (updater: (prev: BookingDraft) => BookingDraft) => void;
  onResetDraft: () => void;
  onClearAllData: () => void;
}

const SECTORS = ['Carapungo', 'Calderón', 'Iñaquito', 'Carcelén', 'Otro sector'];
const SERVICES = ['Ginecología', 'Obstetricia', 'Ecografía', 'Planificación familiar', 'Medicina general', 'Sueroterapia'];

export const BookingScreen: React.FC<Props> = ({
  draft,
  ivuRecord,
  manchesterLevel,
  onChangeDraft,
  onResetDraft,
  onClearAllData,
}) => {
  const draftRef = useRef<BookingDraft>(draft);
  draftRef.current = draft;

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const phoneInfo = normalizeEcuadorPhone(draft.phoneInput);

  const validateAndBuild = (latest: BookingDraft) => {
    const nextErrors: Record<string, string> = {};
    if (latest.fullName.trim().length < 3) {
      nextErrors.fullName = 'Ingresa tu nombre completo.';
    }
    if (!isValidEcuadorCedula(latest.nationalId)) {
      nextErrors.nationalId = 'Cédula ecuatoriana inválida (10 dígitos).';
    }
    const phone = normalizeEcuadorPhone(latest.phoneInput);
    if (phone.status !== 'VALID') {
      nextErrors.phoneInput = phone.helperMessage;
    }
    if (latest.modality === 'Visita a Domicilio' && latest.sector === 'Otro sector' && !latest.customSector.trim()) {
      nextErrors.customSector = 'Indica el sector en el norte de Quito.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const latest = draftRef.current;
    const nextErrors = validateAndBuild(latest);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }

    const msg = buildBookingMessage(latest, ivuRecord, manchesterLevel);
    const url = buildWhatsAppUrl(msg);
    setPreparedMessage(msg);

    onChangeDraft((prev) => ({
      ...prev,
      sessionPrepared: true,
      sessionHistory: [msg, ...prev.sessionHistory].slice(0, 5),
    }));

    window.open(url, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => setIsSubmitting(false), 800);
  };

  return (
    <section className="space-y-4">
      <div className="rounded-3xl bg-roseSurfaceLowest border border-roseOutline p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-roseText">Agendar cita — FEMSENSE.EC</h2>
            <p className="text-sm text-roseTextMuted">{FEMSENSE_BRAND.clinicLocation}</p>
          </div>
          <span className="rounded-full bg-trafficGreenBg text-trafficGreenAccent px-3 py-1 text-xs font-semibold">
            WhatsApp {FEMSENSE_BRAND.whatsappDisplay}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label className="block text-sm font-semibold text-roseText mb-1">Nombre completo</label>
            <input
              type="text"
              value={draft.fullName}
              onChange={(e) => onChangeDraft((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="Ej. María Fernanda López"
              className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText focus:outline-none focus:border-rosePrimary"
            />
            {errors.fullName && <p className="text-xs text-trafficRedAccent mt-1">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-roseText mb-1">Cédula (Ecuador)</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={draft.nationalId}
                onChange={(e) => onChangeDraft((p) => ({ ...p, nationalId: e.target.value.replace(/\D/g, '') }))}
                placeholder="17XXXXXXXX"
                className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText focus:outline-none focus:border-rosePrimary"
              />
              {errors.nationalId && <p className="text-xs text-trafficRedAccent mt-1">{errors.nationalId}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-roseText mb-1">Celular (Ecuador)</label>
              <input
                type="tel"
                value={draft.phoneInput}
                onChange={(e) => onChangeDraft((p) => ({ ...p, phoneInput: e.target.value }))}
                placeholder="0999029427 o +593999029427"
                className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText focus:outline-none focus:border-rosePrimary"
              />
              <p className={`text-xs mt-1 ${phoneInfo.status === 'VALID' ? 'text-trafficGreenAccent' : 'text-roseTextMuted'}`}>
                {errors.phoneInput || phoneInfo.helperMessage}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['En Consultorio', 'Visita a Domicilio'] as AttentionModality[]).map((mod) => {
              const active = draft.modality === mod;
              return (
                <button
                  type="button"
                  key={mod}
                  onClick={() => onChangeDraft((p) => ({ ...p, modality: mod }))}
                  className={`rounded-2xl py-2.5 px-3 text-sm font-semibold border transition ${
                    active
                      ? 'bg-rosePrimary text-white border-rosePrimary'
                      : 'bg-roseSurface text-roseText border-roseOutline'
                  }`}
                >
                  {mod}
                </button>
              );
            })}
          </div>

          {draft.modality === 'Visita a Domicilio' && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-roseText">Sector en el norte de Quito</label>
              <select
                value={draft.sector}
                onChange={(e) => onChangeDraft((p) => ({ ...p, sector: e.target.value }))}
                className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {draft.sector === 'Otro sector' && (
                <input
                  type="text"
                  value={draft.customSector}
                  onChange={(e) => onChangeDraft((p) => ({ ...p, customSector: e.target.value }))}
                  placeholder="Especifica tu sector o referencia"
                  className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText"
                />
              )}
              {errors.customSector && <p className="text-xs text-trafficRedAccent">{errors.customSector}</p>}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-roseText mb-1">Servicio</label>
              <select
                value={draft.serviceReason}
                onChange={(e) => onChangeDraft((p) => ({ ...p, serviceReason: e.target.value }))}
                className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText"
              >
                {SERVICES.map((srv) => (
                  <option key={srv} value={srv}>{srv}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-roseText mb-1">Fecha preferida</label>
              <input
                type="date"
                value={draft.preferredDate}
                onChange={(e) => onChangeDraft((p) => ({ ...p, preferredDate: e.target.value }))}
                className="w-full rounded-2xl border border-roseOutline bg-roseBg px-3.5 py-2.5 text-sm text-roseText"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 min-w-[210px] rounded-2xl bg-whatsappGreen text-white font-semibold py-3 px-4 text-sm disabled:opacity-60"
            >
              {isSubmitting ? 'Preparando enlace...' : 'Agendar y enviar a WhatsApp'}
            </button>
            <button
              type="button"
              onClick={onResetDraft}
              className="rounded-2xl border border-roseOutline bg-roseSurface text-roseText font-semibold py-3 px-4 text-sm"
            >
              Reiniciar borrador
            </button>
          </div>
        </form>

        {preparedMessage && (
          <pre className="rounded-2xl bg-roseSurface p-3 text-xs text-roseText whitespace-pre-wrap border border-roseOutline">
            {preparedMessage}
          </pre>
        )}
      </div>

      <div className="rounded-2xl bg-roseSurface border border-roseOutline p-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-roseTextMuted">
          Privacidad: los datos permanecen en tu sesión actual del navegador (sin base de datos en el servidor).
        </p>
        {!confirmClearOpen ? (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="text-xs font-semibold text-trafficRedAccent underline"
          >
            Limpiar datos locales
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClearAllData();
                setPreparedMessage('');
                setConfirmClearOpen(false);
              }}
              className="rounded-xl bg-trafficRedAccent text-white px-3 py-1 text-xs font-semibold"
            >
              Confirmar borrado
            </button>
            <button
              type="button"
              onClick={() => setConfirmClearOpen(false)}
              className="rounded-xl border border-roseOutline px-3 py-1 text-xs text-roseText"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
