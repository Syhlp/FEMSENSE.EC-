import React, { useState } from 'react';
import { BookingScreen } from './components/booking/BookingScreen';
import { CalculatorsPanel } from './components/CalculatorsPanel';
import { ServicesShowcase } from './components/ServicesShowcase';
import {
  BRAND_CONFIG,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from './data/femsenseData';
import { usePatientSession } from './hooks/usePatientSession';
import { ManchesterLevel } from './types/femsense';
import { assetUrl } from './utils/clinical';

export default function App() {
  const { state, setState, updateBookingDraft, resetDraft, clearAllSessionData } =
    usePatientSession(true);
  const [tab, setTab] = useState<'services' | 'about' | 'booking' | 'triage'>('services');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);

  const toggleManchester = (id: string, level: Exclude<ManchesterLevel, null>) => {
    setState((prev) => {
      const exists = prev.manchesterSelectedIds.includes(id);
      const nextIds = exists
        ? prev.manchesterSelectedIds.filter((x) => x !== id)
        : [...prev.manchesterSelectedIds, id];
      return {
        ...prev,
        manchesterSelectedIds: nextIds,
        manchesterLevel: nextIds.length === 0 ? null : level,
      };
    });
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
    const currentModality = (state.bookingDraft as { modality?: string }).modality;
    const nextModality =
      currentModality === 'DOMICILIO'
        ? 'DOMICILIO'
        : service.modality === 'Domicilio'
          ? 'DOMICILIO'
          : 'CONSULTORIO';

    updateBookingDraft({
      service: service.name,
      modality: nextModality,
    } as Partial<typeof state.bookingDraft>);
    setTab('booking');
  };

  const handleAttachSummaryToBooking = (summaryText: string) => {
    const currentNotes =
      (state.bookingDraft as { notes?: string; reason?: string }).notes ??
      (state.bookingDraft as { notes?: string; reason?: string }).reason ??
      '';
    const nextText = currentNotes ? `${currentNotes}\n${summaryText}` : summaryText;
    updateBookingDraft({ notes: nextText } as Partial<typeof state.bookingDraft>);
    setTab('booking');
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hola FEMSENSE.EC, deseo agendar una consulta o resolver una duda.',
  );

  const triageWhatsAppUrl = buildWhatsAppUrl(
    `Hola FEMSENSE.EC, mi nivel de triaje actual es ${
      state.manchesterLevel ?? 'Sin clasificar'
    } con ${state.ivuRecord.selectedSymptomIds.length} síntoma(s) IVU.`,
  );

  return (
    <div className="min-h-screen bg-roseBg text-roseText flex flex-col">
      <header className="sticky top-0 z-10 bg-roseSurfaceLowest border-b border-roseOutline px-4 py-3">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={assetUrl(BRAND_CONFIG.logo)}
              alt="Logo FEMSENSE.EC"
              className="h-10 w-10 rounded-xl object-cover border border-roseOutline bg-roseSurface"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div>
              <h1 className="text-sm sm:text-base font-bold leading-tight">
                {BRAND_CONFIG.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-roseTextMuted">
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-rosePrimary"
                >
                  IG {BRAND_CONFIG.instagram}
                </a>
                <span>•</span>
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-rosePrimary"
                >
                  TikTok {BRAND_CONFIG.tiktok}
                </a>
                <span>•</span>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-rosePrimary"
                >
                  WhatsApp {BRAND_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('services')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                tab === 'services' ? 'bg-rosePrimary text-white' : 'bg-roseSurface text-roseText'
              }`}
            >
              Servicios
            </button>
            <button
              type="button"
              onClick={() => setTab('about')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                tab === 'about' ? 'bg-rosePrimary text-white' : 'bg-roseSurface text-roseText'
              }`}
            >
              Quiénes somos
            </button>
            <button
              type="button"
              onClick={() => setTab('booking')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                tab === 'booking' ? 'bg-rosePrimary text-white' : 'bg-roseSurface text-roseText'
              }`}
            >
              Citas
            </button>
            <button
              type="button"
              onClick={() => setTab('triage')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                tab === 'triage' ? 'bg-rosePrimary text-white' : 'bg-roseSurface text-roseText'
              }`}
            >
              Calculadoras / IVU
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto p-4 space-y-5 flex-1">
        {tab === 'services' && (
          <ServicesShowcase
            selectedServiceId={selectedServiceId}
            onSelectService={handleSelectService}
          />
        )}

        {tab === 'about' && (
          <section className="rounded-3xl bg-roseSurfaceLowest border border-roseOutline p-6 space-y-4">
            <h2 className="text-xl font-bold">Quiénes somos</h2>
            <p className="text-sm text-roseTextMuted leading-relaxed">
              <strong>{BRAND_CONFIG.name}</strong> es un espacio de atención gineco-obstétrica,
              preventiva y clínica ubicado en <strong>{BRAND_CONFIG.location}</strong>. Reunimos
              evaluación médica, orientación nutricional, ecografía y procedimientos ambulatorios
              con un trato directo y confidencial.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-2xl bg-roseSurface p-4 space-y-1">
                <p className="font-bold text-roseText">Modalidad de atención</p>
                <p className="text-roseTextMuted">
                  Consultorio en Carapungo y opción de visita a domicilio según disponibilidad y
                  sector al momento de agendar.
                </p>
              </div>
              <div className="rounded-2xl bg-roseSurface p-4 space-y-1">
                <p className="font-bold text-roseText">Canales directos</p>
                <p className="text-roseTextMuted">
                  Agenda o resuelve dudas por WhatsApp, Instagram o TikTok con tu resumen previo.
                </p>
              </div>
            </div>
          </section>
        )}

        {tab === 'booking' && (
          <BookingScreen
            draft={state.bookingDraft}
            ivuRecord={state.ivuRecord}
            manchesterLevel={state.manchesterLevel}
            onChangeDraft={updateBookingDraft}
            onResetDraft={resetDraft}
            onClearAllData={clearAllSessionData}
          />
        )}

        {tab === 'triage' && (
          <div className="space-y-4">
            <section className="rounded-3xl bg-roseSurfaceLowest border border-roseOutline p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold">Triaje Manchester rápido</h2>
                  <p className="text-sm text-roseTextMuted">
                    Nivel actual: <strong>{state.manchesterLevel ?? 'Sin clasificar'}</strong> •
                    Síntomas IVU: <strong>{state.ivuRecord.selectedSymptomIds.length}</strong>
                  </p>
                </div>
                <a
                  href={triageWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-rosePrimary px-3.5 py-2 text-xs font-semibold text-white hover:bg-rosePrimaryPressed"
                >
                  Consultar estado por WhatsApp
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleManchester('red_pain', 'ROJO')}
                  className="rounded-2xl bg-trafficRedBg text-trafficRedAccent border border-trafficRedAccent px-3 py-2 text-xs font-semibold"
                >
                  Signo de alarma (Rojo)
                </button>
                <button
                  type="button"
                  onClick={() => toggleManchester('green_check', 'VERDE')}
                  className="rounded-2xl bg-trafficGreenBg text-trafficGreenAccent border border-trafficGreenAccent px-3 py-2 text-xs font-semibold"
                >
                  Control rutinario (Verde)
                </button>
              </div>
            </section>

            <CalculatorsPanel
              onAttachSummaryToBooking={handleAttachSummaryToBooking}
              onSyncTriage={({ level, symptomIds }) =>
                setState((prev) => ({
                  ...prev,
                  manchesterLevel: level,
                  ivuRecord: {
                    ...prev.ivuRecord,
                    selectedSymptomIds: symptomIds,
                  },
                }))
              }
            />
          </div>
        )}
      </main>

      <footer className="border-t border-roseOutline bg-roseSurfaceLowest px-4 py-4 text-xs text-roseTextMuted">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>{BRAND_CONFIG.location}</span>
          <div className="flex flex-wrap gap-3">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Instagram
            </a>
            <a
              href={BRAND_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              TikTok
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
