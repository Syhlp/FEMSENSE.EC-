import React, { useState } from 'react';
import { BookingScreen } from './components/booking/BookingScreen';
import { CalculatorsPanel } from './components/CalculatorsPanel';
import { ServicesShowcase } from './components/ServicesShowcase';
import { BRAND_CONFIG, SERVICES, type ServiceItem } from './data/femsenseData';
import { usePatientSession } from './hooks/usePatientSession';
import { ManchesterLevel } from './types/femsense';
import { assetUrl } from './utils/clinical';
import { FEMSENSE_BRAND } from './utils/whatsapp';

export default function App() {
  const { state, setState, updateBookingDraft, resetDraft, clearAllSessionData } =
    usePatientSession(true);
  const [tab, setTab] = useState<'services' | 'booking' | 'triage'>('services');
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
    updateBookingDraft({
      service: service.name,
      modality:
        service.modality === 'Domicilio'
          ? 'DOMICILIO'
          : service.modality === 'Consultorio'
            ? 'CONSULTORIO'
            : state.bookingDraft.modality,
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

  return (
    <div className="min-h-screen bg-roseBg text-roseText">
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
              <p className="text-xs text-roseTextMuted">
                IG {FEMSENSE_BRAND.instagramHandle} • TikTok {FEMSENSE_BRAND.tiktokHandle}
              </p>
            </div>
          </div>

          <nav className="flex gap-2">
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

      <main className="max-w-4xl mx-auto p-4 space-y-5">
        {tab === 'services' && (
          <ServicesShowcase
            selectedServiceId={selectedServiceId}
            onSelectService={handleSelectService}
          />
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
              <h2 className="text-lg font-bold">Triaje Manchester rápido</h2>
              <p className="text-sm text-roseTextMuted">
                Nivel actual: <strong>{state.manchesterLevel ?? 'Sin clasificar'}</strong> • Síntomas
                IVU: <strong>{state.ivuRecord.selectedSymptomIds.length}</strong>
              </p>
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

            <CalculatorsPanel onAttachSummaryToBooking={handleAttachSummaryToBooking} />
          </div>
        )}
      </main>
    </div>
  );
}
