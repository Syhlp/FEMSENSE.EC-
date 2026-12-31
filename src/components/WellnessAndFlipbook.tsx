import { useMemo, useState } from 'react';
import { ROTARY_FLIPBOOK, buildWhatsAppUrl } from '../data/femsenseData';
import { calculateCycleWindow } from '../utils/clinical';

const FEELINGS = [
  'Buena energía',
  'Cólicos leves',
  'Sensibilidad mamaria',
  'Hidratación completa',
  'Descanso reparador',
  'Cambios de ánimo',
];

export function WellnessAndFlipbook() {
  const [subTab, setSubTab] = useState<
    'cycle' | 'consult' | 'contraception' | 'care' | 'flipbook'
  >('cycle');
  const [fur, setFur] = useState('2026-12-21');
  const [cycleLength, setCycleLength] = useState(28);
  const [bleedingDays, setBleedingDays] = useState(5);
  const [selectedFeelings, setSelectedFeelings] = useState<string[]>(['Buena energía']);

  const cycleData = useMemo(
    () => calculateCycleWindow(fur, cycleLength),
    [fur, cycleLength],
  );

  const cycleDay = useMemo(() => {
    const start = new Date(`${fur}T00:00:00`);
    if (Number.isNaN(start.getTime())) return 1;
    const diff = Math.floor((Date.now() - start.getTime()) / 86400000);
    return (((diff % cycleLength) + cycleLength) % cycleLength) + 1;
  }, [fur, cycleLength]);

  const toggleFeeling = (item: string) => {
    setSelectedFeelings((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-roseText">Ciclo, Bienestar y Guías</h2>
        <p className="text-xs text-roseTextMuted">
          Orientación personal de tu ciclo, anticoncepción, rotafolio institucional y cuidados.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'cycle', label: 'Ciclo menstrual' },
          { id: 'consult', label: 'Mi Consulta' },
          { id: 'contraception', label: 'Anticonceptivos' },
          { id: 'care', label: 'Cuidados' },
          { id: 'flipbook', label: 'Rotafolio' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id as typeof subTab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              subTab === t.id
                ? 'bg-rosePrimary text-white'
                : 'border border-roseOutline bg-white text-roseText'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'cycle' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-rosePrimary bg-roseSurface text-center">
                <span className="text-lg font-bold text-roseText">Día {cycleDay}</span>
                <span className="text-[11px] text-roseTextMuted">de {cycleLength}</span>
              </div>
              <div className="flex-1 space-y-1 text-xs">
                <span className="inline-block rounded-full bg-roseSurface px-3 py-0.5 font-semibold text-rosePrimary">
                  Ventana Fértil / Seguimiento
                </span>
                <p className="text-roseTextMuted">
                  Orientación educativa de bienestar: estas fechas son estimadas y no sustituyen
                  métodos anticonceptivos ni valoración médica.
                </p>
              </div>
            </div>

            {cycleData && (
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-2xl border border-roseOutline p-3.5">
                  <p className="text-roseTextMuted">Ventana fértil est.</p>
                  <p className="text-sm font-bold text-roseText">
                    {cycleData.fertileStart.toLocaleDateString('es-EC')} –{' '}
                    {cycleData.fertileEnd.toLocaleDateString('es-EC')}
                  </p>
                </div>
                <div className="rounded-2xl border border-roseOutline p-3.5">
                  <p className="text-roseTextMuted">Próximo período</p>
                  <p className="text-sm font-bold text-roseText">
                    {cycleData.nextPeriod.toLocaleDateString('es-EC')}
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <label className="rounded-2xl border border-roseOutline p-3 space-y-1">
                <span className="text-roseTextMuted">Inicio FUM</span>
                <input
                  type="date"
                  value={fur}
                  onChange={(e) => setFur(e.target.value)}
                  className="w-full rounded-lg border border-roseOutline px-2 py-1 text-xs"
                />
              </label>
              <div className="rounded-2xl border border-roseOutline p-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCycleLength((d) => Math.max(21, d - 1))}
                  className="font-bold text-rosePrimary px-2"
                >
                  −
                </button>
                <div className="text-center">
                  <p className="text-roseTextMuted">Duración ciclo</p>
                  <p className="font-bold">{cycleLength} días</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCycleLength((d) => Math.min(45, d + 1))}
                  className="font-bold text-rosePrimary px-2"
                >
                  +
                </button>
              </div>
              <div className="rounded-2xl border border-roseOutline p-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setBleedingDays((d) => Math.max(2, d - 1))}
                  className="font-bold text-rosePrimary px-2"
                >
                  −
                </button>
                <div className="text-center">
                  <p className="text-roseTextMuted">Días sangrado</p>
                  <p className="font-bold">{bleedingDays} días</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBleedingDays((d) => Math.min(10, d + 1))}
                  className="font-bold text-rosePrimary px-2"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-3">
            <h3 className="text-sm font-bold text-roseText">¿Cómo te sientes hoy?</h3>
            <div className="flex flex-wrap gap-2">
              {FEELINGS.map((item) => {
                const active = selectedFeelings.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleFeeling(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      active
                        ? 'border-rosePrimary bg-rosePrimary text-white'
                        : 'border-roseOutline bg-white text-roseText'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {subTab === 'flipbook' && (
        <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-roseText">{ROTARY_FLIPBOOK.title}</h3>
            <p className="text-xs text-roseTextMuted">{ROTARY_FLIPBOOK.subtitle}</p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 text-xs">
            {ROTARY_FLIPBOOK.modules.map((mod) => (
              <li
                key={mod}
                className="rounded-2xl bg-roseSurface p-3 font-medium text-roseText"
              >
                • {mod}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <a
              href={ROTARY_FLIPBOOK.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-rosePrimary px-4 py-2.5 text-xs font-semibold text-white"
            >
              Abrir rotafolio interactivo
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hola FEMSENSE.EC, quisiera recibir el rotafolio institucional.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-rosePrimary px-4 py-2.5 text-xs font-semibold text-rosePrimary"
            >
              Solicitar por WhatsApp
            </a>
          </div>
        </div>
      )}

      {(subTab === 'consult' || subTab === 'contraception' || subTab === 'care') && (
        <div className="rounded-3xl border border-roseOutline bg-white p-5 space-y-2 text-xs text-roseText">
          <p className="font-bold text-sm">
            {subTab === 'consult'
              ? 'Preparación para tu consulta'
              : subTab === 'contraception'
                ? 'Orientación anticonceptiva'
                : 'Cuidados preventivos'}
          </p>
          <p className="text-roseTextMuted">
            Trae exámenes previos, lista de medicamentos y anota tus dudas. Para colocación o
            retiro de implante, ecografía o control en Quito, agenda desde la pestaña Citas.
          </p>
        </div>
      )}
    </section>
  );
}
