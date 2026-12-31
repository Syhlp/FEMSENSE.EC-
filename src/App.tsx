import React, { useState } from 'react';
import { BookingScreen } from './components/booking/BookingScreen';
import { CalculatorsPanel } from './components/CalculatorsPanel';
import { PregnancyTracker } from './components/PregnancyTracker';
import { ServicesShowcase } from './components/ServicesShowcase';
import { WellnessAndFlipbook } from './components/WellnessAndFlipbook';
import {
  BRAND_CONFIG,
  ROTARY_FLIPBOOK,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from './data/femsenseData';
import { usePatientSession } from './hooks/usePatientSession';
import { ManchesterLevel } from './types/femsense';
import { assetUrl } from './utils/clinical';

type AppTab = 'home' | 'pregnancy' | 'wellness' | 'triage' | 'booking';

export default function App() {
  const { state, setState, updateBookingDraft, resetDraft, clearAllSessionData } =
    usePatientSession(true);
  const [tab, setTab] = useState<AppTab>('home');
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

  const navItems: { id: AppTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: '⌂' },
    { id: 'pregnancy', label: 'Embarazo', icon: '♀' },
    { id: 'wellness', label: 'Bienestar', icon: '♡' },
    { id: 'triage', label: 'IVU / Triaje', icon: '✚' },
    { id: 'booking', label: 'Citas', icon: '◫' },
  ];

  return (
    <div className="min-h-screen bg-roseBg text-roseText flex flex-col pb-20">
      <header className="sticky top-0 z-10 bg-roseSurfaceLowest/95 backdrop-blur border-b border-roseOutline px-4 py-2.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setTab('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src={assetUrl(BRAND_CONFIG.logo)}
              alt="Logo FEMSENSE.EC"
              className="h-9 w-9 rounded-full object-cover border border-roseOutline bg-roseSurface"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div>
              <p className="text-sm font-bold leading-tight">{BRAND_CONFIG.shortName}</p>
              <p className="text-[11px] text-roseTextMuted">Pacientes y Bienestar · Quito</p>
            </div>
          </button>

          <a
            href={ROTARY_FLIPBOOK.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-roseOutline bg-roseSurface px-3 py-1.5 text-xs font-semibold text-rosePrimary hover:bg-rosePrimary hover:text-white transition"
          >
            Rotafolio
          </a>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto p-4 space-y-5 flex-1">
        {tab === 'home' && (
          <div className="space-y-5">
            <section className="rounded-3xl border border-roseOutline bg-roseSurface p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <img
                  src={assetUrl(BRAND_CONFIG.logo)}
                  alt="Logo FEMSENSE.EC"
                  className="h-12 w-12 rounded-full object-cover border border-roseOutline bg-white"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div>
                  <h1 className="text-xl font-bold leading-tight">{BRAND_CONFIG.shortName}</h1>
                  <span className="inline-block rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-rosePrimary">
                    ✦ Pacientes y Bienestar
                  </span>
                </div>
              </div>

              <p className="text-sm text-roseText leading-snug">
                Tu espacio cercano de ginecología, control prenatal y bienestar en Quito.
              </p>
              <p className="text-xs text-roseTextMuted">
                📍 {BRAND_CONFIG.location} · {BRAND_CONFIG.whatsappDisplay}
              </p>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-2xl bg-rosePrimary py-3 text-sm font-semibold text-white hover:bg-rosePrimaryPressed"
              >
                WhatsApp directo ({BRAND_CONFIG.whatsappDisplay})
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-2xl border border-roseOutline bg-white py-2.5 text-xs font-semibold text-roseText hover:bg-roseSurfaceLowest"
                >
                  IG {BRAND_CONFIG.instagram}
                </a>
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-2xl border border-roseOutline bg-white py-2.5 text-xs font-semibold text-roseText hover:bg-roseSurfaceLowest"
                >
                  TikTok {BRAND_CONFIG.tiktok}
                </a>
              </div>
            </section>

            <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTab('pregnancy')}
                className="rounded-2xl border border-roseOutline bg-white p-4 text-center space-y-1 hover:bg-roseSurface"
              >
                <p className="text-sm font-bold text-roseText">Mi Embarazo</p>
                <p className="text-xs text-roseTextMuted">Semana 16 · Guía</p>
              </button>
              <button
                type="button"
                onClick={() => setTab('wellness')}
                className="rounded-2xl border border-roseOutline bg-white p-4 text-center space-y-1 hover:bg-roseSurface"
              >
                <p className="text-sm font-bold text-roseText">Ciclo y Guías</p>
                <p className="text-xs text-roseTextMuted">Autocuidado · Rotafolio</p>
              </button>
              <button
                type="button"
                onClick={() => setTab('booking')}
                className="rounded-2xl border border-roseOutline bg-white p-4 text-center space-y-1 hover:bg-roseSurface"
              >
                <p className="text-sm font-bold text-roseText">Agendar</p>
                <p className="text-xs text-roseTextMuted">Consultorio / Casa</p>
              </button>
              <button
                type="button"
                onClick={() => setTab('triage')}
                className="rounded-2xl border border-roseOutline bg-white p-4 text-center space-y-1 hover:bg-roseSurface"
              >
                <p className="text-sm font-bold text-roseText">Registro IVU</p>
                <p className="text-xs text-roseTextMuted">Síntomas urinarios</p>
              </button>
              <button
                type="button"
                onClick={() => setTab('triage')}
                className="col-span-2 sm:col-span-1 rounded-2xl border border-roseOutline bg-white p-4 text-center space-y-1 hover:bg-roseSurface"
              >
                <p className="text-sm font-bold text-roseText">Triaje Manchester</p>
                <p className="text-xs text-roseTextMuted">Prioridad clínica</p>
              </button>
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Nuestros servicios en Quito</h2>
                  <p className="text-xs text-roseTextMuted">
                    Explora cada especialidad y toca para agendar
                  </p>
                </div>
                <span className="rounded-full bg-roseSurface px-3 py-1 text-xs font-semibold text-roseText">
                  {SERVICES.length} / {SERVICES.length}
                </span>
              </div>

              <ServicesShowcase
                selectedServiceId={selectedServiceId}
                onSelectService={handleSelectService}
              />
            </section>
          </div>
        )}

        {tab === 'pregnancy' && (
          <PregnancyTracker onAttachToBooking={handleAttachSummaryToBooking} />
        )}

        {tab === 'wellness' && <WellnessAndFlipbook />}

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

      <nav className="fixed bottom-0 inset-x-0 z-20 border-t border-roseOutline bg-roseSurfaceLowest/95 backdrop-blur px-2 py-1.5">
        <div className="max-w-4xl mx-auto grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-2xl py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-roseSurface text-rosePrimary'
                    : 'text-roseTextMuted hover:bg-roseBg'
                }`}
              >
                <span className="text-sm leading-none">{item.icon}</span>
                <span className="mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
