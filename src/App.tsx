import React, { useState } from 'react';
import { BookingScreen } from './components/booking/BookingScreen';
import { usePatientSession } from './hooks/usePatientSession';
import { ManchesterLevel } from './types/femsense';
import { FEMSENSE_BRAND } from './utils/whatsapp';

export default function App() {
  const { state, setState, updateBookingDraft, resetDraft, clearAllSessionData } = usePatientSession(true);
  const [tab, setTab] = useState<'booking' | 'triage'>('booking');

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

  return (
    <div className="min-h-screen bg-roseBg text-roseText">
      <header className="sticky top-0 z-10 bg-roseSurfaceLowest border-b border-roseOutline px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="./assets/aistudio/img_femsense_logo_rose.jpg"
              alt="Logo FEMSENSE.EC"
              className="h-10 w-10 rounded-xl object-cover border border-roseOutline"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div>
              <h1 className="text-base font-bold leading-tight">FEMSENSE. EC, GINECOLOGIA-OBSTETRICIA-INTEGRAL</h1>
              <p className="text-xs text-roseTextMuted">
                IG {FEMSENSE_BRAND.instagramHandle} • TikTok {FEMSENSE_BRAND.tiktokHandle}
              </p>
            </div>
          </div>
          <nav className="flex gap-2">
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
              IVU / Triaje
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4">
        {tab === 'booking' ? (
          <BookingScreen
            draft={state.bookingDraft}
            ivuRecord={state.ivuRecord}
            manchesterLevel={state.manchesterLevel}
            onChangeDraft={updateBookingDraft}
            onResetDraft={resetDraft}
            onClearAllData={clearAllSessionData}
          />
        ) : (
          <section className="rounded-3xl bg-roseSurfaceLowest border border-roseOutline p-5 space-y-4">
            <h2 className="text-lg font-bold">Triaje Manchester y IVU (base migrada)</h2>
            <p className="text-sm text-roseTextMuted">
              Nivel actual: <strong>{state.manchesterLevel ?? 'Sin clasificar'}</strong> • Síntomas IVU:{' '}
              <strong>{state.ivuRecord.selectedSymptomIds.length}</strong>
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
        )}
      </main>
    </div>
  );
}
